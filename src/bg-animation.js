import YAML from 'yaml'
import * as sass from 'sass';

var isDebug = false,
  pluginVersion = VERSION || "dev",
  lovelaceUI = {},
  viewPath,
  rootPluginConfig,
  galleryRootManifest,
  zIndex = 1,
  domObserver = {},
  processedPackageManifests = {},
  playlistIndexes = {},
  applicationIdentifiers = { "appNameShort": "lovelace-bg-animation", "rootFolderName": "lovelace-bg-animation", "scriptName": ["bg-animation.min.js", "bg-animation.js"] }, memoryCache = {}, uiWriteDelay;

function sortArray(array, method) {
  const methods = { random: () => array.sort(() => Math.random() - 0.5), reverse: () => array.reverse(), id_asc: () => array.sort((a, b) => a.id - b.id), id_desc: () => array.sort((a, b) => b.id - a.id) };
  return methods[method]?.() || console.error('Invalid sorting method') || array;
}

async function setPlaylistIndexes() {
  playlistIndexes = { "global": { "current": 0, "next": 0, "timeout": false }, "view": { "current": 0, "next": 0, "timeout": false } }
}

async function getGalleryRootManifest() {
  try {
    let checkCacheGalleryManifest = retrieveCache(applicationIdentifiers["appNameShort"] + "_galleryRootManifest");
    if (checkCacheGalleryManifest && rootPluginConfig.cache === true) {
      galleryRootManifest = checkCacheGalleryManifest
      return true;
    } else {
      let url;
      if (rootPluginConfig.gallery.type == "local") {
        url = window.location.origin + lovelaceUI.pluginAssetPath + "/gallery/" + rootPluginConfig.gallery.manifestFileName
      } else {
        url = rootPluginConfig.gallery.remoteRootUrl + "/gallery/" + rootPluginConfig.gallery.manifestFileName
      }

      let response = await fetch(url, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Failed to fetch gallery manifest`);
      }

      let responseJson = await response.json();
      if (rootPluginConfig.cache === true) {
        storeCache(applicationIdentifiers["appNameShort"] + "_galleryRootManifest", responseJson)
      }
      galleryRootManifest = responseJson
    }

  } catch (error) {
    isDebug ? console.error("getGalleryRootManifest: Failed to fetch gallery manifest:", error) : null;
    return null;
  }
}

async function getPackageManifest(packageConfig) {
  try {
    isDebug ? console.log("getPackageManifest: " + packageConfig?.id) : null;
    let packageManifestId = packageConfig.id;
    let packageCacheKey = btoa(packageManifestId + Object.entries(packageConfig.parameters || { 0: "none" }).map(([key, value]) => `${key}:${value}`).join(' '));
    let checkCachePackageManifest = retrieveCache(applicationIdentifiers["appNameShort"] + "_packageRaw__" + packageCacheKey);
    if (checkCachePackageManifest && packageConfig.cache === true && rootPluginConfig.cache === true) {
      return checkCachePackageManifest;
    } else {
      let url;
      if (rootPluginConfig.gallery.type == "local") {
        url = window.location.origin + lovelaceUI.pluginAssetPath + "/gallery/packages/" + packageManifestId + "/" + "package.yaml"
      } else {
        url = rootPluginConfig.gallery.remoteRootUrl + "/gallery/packages/" + packageManifestId + "/" + "package.yaml"
      }
      let response = await fetch(url, { cache: "no-store" });

      if (!response.ok) {
        throw new Error('Failed to fetch package manifest: ' + packageManifestId);
      }
      let packageManifest = await YAML.parse(await response.text());

      if (packageConfig.cache === true && rootPluginConfig.cache === true) {
        storeCache(applicationIdentifiers["appNameShort"] + "_packageRaw__" + packageCacheKey, packageManifest);
      }
      return packageManifest;
    }
  } catch (error) {
    isDebug ? console.error("getPackageManifest: Failed to fetch package manifest: " + error) : null;
    return null;
  }
}

async function processPackageManifest(packageConfig, packageManifest) {
  try {
    isDebug ? console.log("processPackageManifest: Called packagemani") : null;
    let packageManifestName = packageConfig.id;
    let packageCacheKey = btoa(packageManifestName + Object.entries(packageConfig.parameters || { 0: "none" }).map(([key, value]) => `${key}:${value}`).join(' '));

    if (packageConfig.packageOverride) {
      isDebug ? console.log("processPackageManifest: Applying manifest overrides for " + packageConfig.id) : null;
      packageManifest = {
        ...packageManifest,
        ...Object.fromEntries(
          Object.entries(packageConfig.packageOverride).filter(([key]) => key !== 'metadata' && key !== 'template')
        )
      }
    }

    let checkCachePackageManifest = retrieveCache(applicationIdentifiers["appNameShort"] + "_packageProcessed__" + packageCacheKey);
    if (checkCachePackageManifest && packageConfig.cache === true && rootPluginConfig.cache === true) {
      return checkCachePackageManifest;
    } else {
      let environment = {}
      if (rootPluginConfig.gallery.type == "local") {
        environment["rootPath"] = window.location.origin + lovelaceUI.pluginAssetPath;
      } else {
        environment["rootPath"] = rootPluginConfig.gallery.remoteRootUrl;
      }

      environment["basePath"] = environment["rootPath"] + "/gallery/packages/" + packageManifestName + "/";
      environment["commonPath"] = environment["rootPath"] + "/gallery/common/"

      if (packageManifest.compile) {
        for (const [index, value] of packageManifest.compile.entries()) {
          if (value.hasOwnProperty("scss")) {
            packageManifest.compile[index]["__processed"] = sass.compileString(packageManifest.compile[index].scss).css;
          }
        }
      }
      packageManifest.template__processed = packageManifest.template

      if (typeof window !== 'undefined') {
        if (packageManifest?.helpers?.insert_baseurl == true) {
          isDebug ? console.log("processPackageManifest: Inserting baseurl") : null;
          let insert_baseurl = '<base href="' + environment["basePath"] + '" target="_blank">';
          if (packageManifest.template.includes('<head>')) {
            packageManifest.template__processed = packageManifest.template.replace(/(?<=<head>)/, `\n${insert_baseurl}`);
          } else if (packageManifest.template.includes('<html>')) {
            packageManifest.template__processed = packageManifest.template.replace(/(?<=<html>)/, `\n${insert_baseurl}`);
          }
        }
      }

      if (packageManifest.template) {
        const regex = /\{\{\s*(compile|parameter|parameters|param|metadata|meta|environment|env|common):\s*([\s\S]*?)\s*\}\}/g;
        packageManifest.template__processed = packageManifest.template__processed.replace(regex, function (match, type, key) {
          key = key.trim();
          switch (type) {
            case 'compile':
              return packageManifest.compile.find(item => item.id === key)?.__processed || '';
            case 'parameters':
            case 'parameter':
            case 'param':
              // != null so false and 0 set by the user are kept rather than replaced by the default
              if (packageConfig.parameters?.[key] != null) return packageConfig.parameters[key];
              return packageManifest.parameters?.find(item => item.name == key)?.default ?? match;
            case 'metadata':
            case 'meta':
              return packageManifest.metadata?.[key] || match;
            case 'environment':
            case 'env':
              return environment[key] || match;
            case 'common':
              try {
                if (galleryRootManifest?.common && galleryRootManifest?.common[key]) {
                  return environment["commonPath"] + galleryRootManifest?.common[key].hash + "_" + galleryRootManifest?.common[key].filename
                } else {
                  return match;
                }
              } catch (error) {
                console.error(`Failed to process common: ${key}`, error);
                return match;
              }
            default:
              return match;
          }
        });

      } else {
        isDebug ? console.error("processPackageManifest: Template does not exist in package, it is required.") : null;
      }

      if (packageConfig.cache === true && rootPluginConfig.cache === true) {
        storeCache(applicationIdentifiers["appNameShort"] + "_packageProcessed__" + packageCacheKey, packageManifest);
      }

      return packageManifest;
    }

  } catch (error) {
    isDebug ? console.error("processPackageManifest: Failed to process the package manifest: " + packageManifest, error) : null;
    return null;
  }
}

function retrieveCache(cacheKey) {
  try {
    const item = sessionStorage.getItem(cacheKey);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    isDebug ? console.error("retrieveCache: Error accessing sessionStorage:", error) : null;
    return null;
  }
}

function storeCache(cacheKey, data) {
  try {
    sessionStorage.setItem(cacheKey, JSON.stringify(data));
  } catch (error) {
    isDebug ? console.error("storeCache: Error storing data in sessionStorage:", error) : null;
  }
}

function opportunisticallyDetermineLocalInstallPath() {
  try {
    if (memoryCache.installPath == undefined) {
      if (!memoryCache.scriptTags) {
        memoryCache.scriptTags = Array.from(document.querySelectorAll('script[src]')).find(script =>
          script.src.includes('lovelace-bg-animation') ||
          applicationIdentifiers.scriptName.some(name => script.src.includes(name))
        );
      }
      let src = memoryCache.scriptTags.src.replace(window.location.origin, '').split('?')[0];
      applicationIdentifiers.scriptName.forEach(key => src = src.replace(key, ''));
      memoryCache.installPath = src.replace('/dist/', '/dist').replace(/\/$/, '');
      isDebug ? console.log("opportunisticallyDetermineLocalInstallPath: " + memoryCache.installPath) : null;
    }
    return memoryCache.installPath;
  } catch (error) {
    return null;
  }
}

function processBackgroundSchema(config) {
  return config
    ? config.map(item => ({
      ...item,
      style: item?.style ?? 'min-width: 100vw; min-height: 100vh; border:0; overflow: hidden;',
      cache: item?.cache !== undefined ? item.cache : true,
      duration: item?.duration ?? false,
      redraw: item?.redraw ?? 0,
      conditions: item?.conditions ?? false,
      packageOverride: item?.packageOverride ?? false,
    }))
    : false;
}

function initializeRuntimeVariables() {
  rootPluginConfig = lovelaceUI?.lovelaceObject?.config["bg-animation"]
  rootPluginConfig = {
    "gallery": {
      "type": rootPluginConfig.gallery?.type ?? "remote",
      "localRootPath": rootPluginConfig.gallery?.localRootPath ?? "/local/lovelace-bg-animation/dist",
      "manifestFileName": rootPluginConfig.gallery?.manifestFileName ?? "gallery.manifest",
      "remoteRootUrl": rootPluginConfig.gallery?.remoteRootUrl ?? "https://live-bg-animations.pages.dev"
    },
    "transition": {
      "enable": rootPluginConfig.transition?.enable ?? true,
      "duration": rootPluginConfig.transition?.duration ?? 1000,
    },
    "overlay": {
      "show": rootPluginConfig.overlay?.show ?? true,
      "style": rootPluginConfig.overlay?.style ?? "",
    },
    "duration": rootPluginConfig.duration ?? 50000,
    "conditions": rootPluginConfig.conditions ?? {},
    "loadTimeout": rootPluginConfig.loadTimeout ?? 5000,
    "cache": rootPluginConfig.cache !== undefined ? rootPluginConfig.cache : true,
    "parentStyle": rootPluginConfig.parentStyle ?? "position: fixed; right: 0; top: 0; min-width: 100vw; min-height: 100vh; z-index: -10;",
    "transparency": {
      "header": {
        "enable": rootPluginConfig.transparency?.header?.enable ?? true,
        "style": rootPluginConfig.transparency?.header?.style ?? ".header.bg-animation-style {background: transparent !important; --primary-background-color: transparent !important;}",
      },
      "sidebar": {
        "enable": rootPluginConfig.transparency?.sidebar?.enable ?? false,
        "style": rootPluginConfig.transparency?.sidebar?.style ?? "background: transparent !important;",
      },
      "background": rootPluginConfig.transparency?.background ?? "#view > hui-view-background, #view > hui-view, #view.bg-animation-style {background: transparent !important;}",
    },
    "background": {
      "global": processBackgroundSchema(rootPluginConfig.background.global),
      "view": rootPluginConfig.background.view
        ? Object.keys(rootPluginConfig.background.view).reduce((acc, key) => {
          acc[key] = processBackgroundSchema(rootPluginConfig.background.view[key]);
          return acc;
        }, {})
        : false,
    },
    "sort": ["random", "reverse", "id_asc", "id_desc"].includes(rootPluginConfig?.sort) ? rootPluginConfig.sort : "random",
    "interaction": {
      "mouse": resolveMouseEvents(rootPluginConfig.interaction?.mouse),
      "gesture": resolveGestureConfig(rootPluginConfig.interaction?.gesture),
      "click": ["next", "random"].includes(rootPluginConfig.interaction?.click) ? rootPluginConfig.interaction.click : false,
    },
  }

  lovelaceUI.pluginAssetPath = (() => {
    if (rootPluginConfig.gallery?.type == "local") {
      if (lovelaceUI?.lovelaceObject?.config["bg-animation"]?.gallery?.localRootPath) {
        return lovelaceUI?.lovelaceObject?.config["bg-animation"]?.gallery?.localRootPath.replace(/\/$/, '');
      } else if (opportunisticallyDetermineLocalInstallPath()) {
        return opportunisticallyDetermineLocalInstallPath();
      } else {
        return rootPluginConfig.gallery.localRootPath;
      }
    } else {
      return rootPluginConfig.gallery.remoteRootUrl;
    }
  })();
}

function initializeLovelaceVariables() {
  try {
    lovelaceUI = {}
    lovelaceUI.haMainElement = document.querySelector("body > home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot;
    lovelaceUI.partialPanelResolverElement = lovelaceUI.haMainElement?.querySelector("ha-drawer > partial-panel-resolver");
    lovelaceUI.panelElement = lovelaceUI.partialPanelResolverElement?.querySelector("ha-panel-lovelace")?.shadowRoot;
    lovelaceUI.huiRootElement = lovelaceUI.panelElement?.querySelector("hui-root");
    lovelaceUI.headerElement = lovelaceUI.huiRootElement?.shadowRoot?.querySelector("div > div.header");
    lovelaceUI.sidebarElement = lovelaceUI.haMainElement?.querySelector("ha-sidebar");
    lovelaceUI.viewElement = lovelaceUI.huiRootElement?.shadowRoot?.querySelector("#view");
    lovelaceUI.huiViewElement = lovelaceUI.viewElement?.querySelector("hui-view");
    lovelaceUI.groundElement = lovelaceUI.huiRootElement?.shadowRoot?.querySelector("div");
    lovelaceUI.lovelaceObject = lovelaceUI.huiRootElement?.lovelace;
    return !!lovelaceUI.lovelaceObject;
  } catch (error) {
    isDebug ? console.error("initializeLovelaceVariables: Error in initializeRuntimeVariables:", error) : null;
    return false;
  }
}

function initializeBackgroundElements() {
  isDebug ? console.log("initializeBackgroundElements: Called") : null;
  if (lovelaceUI.groundElement.querySelector("#bg-animation-container")) {
    isDebug ? console.log("initializeBackgroundElements: Elements already exist, skipping") : null;
    return;
  }
  lovelaceUI.bgRootElement = document.createElement("div");
  lovelaceUI.bgRootElement.id = "bg-animation-container";
  lovelaceUI.bgRootElement.style.cssText = rootPluginConfig.parentStyle;
  lovelaceUI.groundElement.prepend(lovelaceUI.bgRootElement);
  isDebug ? console.log("initializeBackgroundElements: Created element") : null;
  ["bg-animation-0", "bg-animation-1"].forEach((index, key) => {
    lovelaceUI.bgRootElement.insertAdjacentHTML('beforeend', `<div id="${index}" class="bg-animation-container" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%"></div>`);
  });
  lovelaceUI.frameContainers = lovelaceUI.bgRootElement.querySelectorAll('.bg-animation-container');
  if (rootPluginConfig.overlay?.show) {
    lovelaceUI.bgRootElement.insertAdjacentHTML('beforeend', `<div id="bg-overlay" ${rootPluginConfig.overlay.style ? `style="${rootPluginConfig.overlay.style}"` : ''}></div>`);
  }
}

function togglePanelBackground(state) {
  if (!lovelaceUI.partialPanelResolverElement) {
    lovelaceUI.partialPanelResolverElement = lovelaceUI.haMainElement?.querySelector("ha-drawer > partial-panel-resolver");
  }
  if (state) {
    lovelaceUI.partialPanelResolverElement?.style.setProperty('--ha-panel-background', 'transparent', 'important');
  } else {
    lovelaceUI.partialPanelResolverElement?.style.removeProperty('--ha-panel-background');
  }
}

function toggleLovelaceStyle(state) {
  lovelaceUI.rootStyleElement = lovelaceUI.huiRootElement.shadowRoot.querySelector("#bg-animation-styles-root");
  if (!lovelaceUI.rootStyleElement) {
    lovelaceUI.rootStyleElement = document.createElement("style");
    lovelaceUI.rootStyleElement.id = "bg-animation-styles-root";
    lovelaceUI.huiRootElement.shadowRoot.prepend(lovelaceUI.rootStyleElement);
  }
  lovelaceUI.rootStyleElement.innerHTML =
    rootPluginConfig.transparency.background +
    (rootPluginConfig.transparency.header.enable ? rootPluginConfig.transparency.header.style : '');
  if (rootPluginConfig.transparency.sidebar.enable) {
    lovelaceUI.sidebarElement?.style && (lovelaceUI.sidebarElement.style.cssText += rootPluginConfig.transparency.sidebar.style);
  }
  ['headerElement', 'viewElement', 'sidebarElement'].forEach(key => {
    const el = lovelaceUI[key];
    el?.classList?.[state ? 'add' : 'remove']('bg-animation-style');
  });
  togglePanelBackground(state);
}

// One swap at a time: overlapping swaps (quick clicks, redraw timers) could leave extra iframes behind.
let frameSwapChain = Promise.resolve(), frameSwapsPending = 0, frameDrawSeq = 0;
function processBackgroundFrame(packageConfig, packageManifest) {
  frameSwapsPending++;
  const run = frameSwapChain.then(() => swapBackgroundFrame(packageConfig, packageManifest)).finally(() => frameSwapsPending--);
  frameSwapChain = run.catch(() => { });
  return run;
}

async function swapBackgroundFrame(packageConfig, packageManifest) {
  isDebug ? console.log("processBackgroundFrame: Called") : null;
  const drawId = String(++frameDrawSeq);
  const createIframe = (containerElement) => {
    const iframeElement = document.createElement('iframe');
    iframeElement.frameborder = "0";
    iframeElement.scrolling = "no";
    iframeElement.className = applicationIdentifiers.appNameShort;
    iframeElement.srcdoc = packageManifest.template__processed;
    iframeElement.dataset.mouse = (packageConfig.interaction?.mouse !== undefined
      ? resolveMouseEvents(packageConfig.interaction.mouse)
      : rootPluginConfig.interaction.mouse).join(' ');
    iframeElement.style.cssText = packageConfig.style;
    Object.assign(iframeElement.style, { zIndex: zIndex++, opacity: '0', position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', transition: rootPluginConfig.transition.enable ? `opacity ${rootPluginConfig.transition.duration}ms ease-in-out` : '' });
    containerElement.replaceChildren(iframeElement);
    let environmentVars = {
      "lovelaceUI": lovelaceUI,
      "basePath": lovelaceUI.pluginAssetPath + "/gallery/packages/" + packageConfig.id + "/",
      "commonPath": lovelaceUI.pluginAssetPath + "/gallery/common/",
      "rootPath": lovelaceUI.pluginAssetPath + "/",
      "assetPath": lovelaceUI.pluginAssetPath + "/gallery/packages/" + packageConfig.id + "/",
      "packageManifest": packageManifest,
      "packageConfig": packageConfig
    };
    if (packageManifest.parameters) {
      packageManifest.parameters.forEach(param => {
        if (param.behavior === 'environment') {
          if (!environmentVars[param.name]) {
            environmentVars[param.name] = packageConfig.parameters?.[param.name] ?? param.default;
          }
        }
      });
    }
    if (iframeElement?.contentWindow) {
      iframeElement.contentWindow["env"] = environmentVars;
    }
    return iframeElement;
  };

  const loadIframeWithHardTimeout = (iframe, timeoutDuration) =>
    new Promise(resolve => {
      const timeoutId = setTimeout(() => resolve(true), timeoutDuration);
      iframe.onload = iframe.onerror = () => {
        clearTimeout(timeoutId);
        resolve(true);
      };
    });

  let inactiveFrame = Array.from(lovelaceUI.frameContainers).find(frame => frame.getAttribute('data-frame-active') !== 'true'),
    activeFrame = Array.from(lovelaceUI.frameContainers).find(frame => frame.getAttribute('data-frame-active') == 'true');

  if (inactiveFrame) {
    isDebug ? console.log("processBackgroundFrame: Inactive frame") : null;
    let iframeElm = createIframe(inactiveFrame);
    await loadIframeWithHardTimeout(iframeElm, rootPluginConfig.loadTimeout);
    inactiveFrame.setAttribute('data-frame-active', 'true');
    // could go further, check if data-frame-id exist and new param for redraw - check if matches and break
    inactiveFrame.setAttribute('data-package-id', packageConfig.id);
    inactiveFrame.dataset.drawId = drawId;
    iframeElm.style.opacity = '1';
    if (activeFrame) {
      isDebug ? console.log("processBackgroundFrame: Found active frame") : null;
      activeFrame.setAttribute('data-frame-active', 'false');
      let activeFrameIframe = activeFrame.querySelector('iframe');
      await new Promise(resolve => setTimeout(() => {
        activeFrameIframe.remove();
        resolve();
      }, rootPluginConfig.transition.enable ? rootPluginConfig.transition.duration + 200 : 0));
      isDebug ? console.log("processBackgroundFrame: end active") : null;
    }
  } else {
    isDebug ? console.log("processBackgroundFrame: No inactive frame found") : null;
    lovelaceUI.frameContainers.forEach(frame => {
      frame.innerHTML = '';
      frame.setAttribute('data-frame-active', 'false');
    });
  }

  if (packageConfig?.redraw !== false && packageConfig.redraw > 500) {
    isDebug ? console.log("processBackgroundFrame: Setting up redraw for " + packageConfig.id + " ms") : null;
    setTimeout(() => {
      // Only the latest draw redraws, so coming back to this background can't start a second timer chain.
      let currentFrame = Array.from(lovelaceUI.frameContainers).find(frame => frame.getAttribute('data-frame-active') == 'true' && frame.dataset.drawId == drawId);
      if (currentFrame) {
        processBackgroundFrame(packageConfig, packageManifest);
      }
      isDebug ? console.log("processBackgroundFrame: mismatch protection") : null;
    }, packageConfig.redraw);
  }

}

const mouseEventGroups = {
  hover: ['pointermove', 'mousemove'],
  scroll: ['wheel'],
  click: ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click'],
  touch: ['touchstart', 'touchmove', 'touchend', 'touchcancel'],
};
const mouseMoveEvents = ['pointermove', 'mousemove', 'touchmove'];
let interactionRelayInstalled = false;

function resolveMouseEvents(value) {
  if (value === true) return ['hover', 'scroll', 'touch'];
  if (!value) return [];
  return [].concat(value).map(group => String(group).toLowerCase().trim()).filter(group => mouseEventGroups[group]);
}

function getMouseEventGroup(type) {
  return Object.keys(mouseEventGroups).find(group => mouseEventGroups[group].includes(type));
}

function getActiveBackgroundIframe() {
  const container = Array.from(lovelaceUI.frameContainers || []).find(frame => frame.getAttribute('data-frame-active') === 'true');
  return container?.querySelector('iframe') || null;
}

function relayEventToBackground(event, iframe) {
  const win = iframe?.contentWindow, doc = iframe?.contentDocument;
  if (!win || !doc) return;

  const rect = iframe.getBoundingClientRect();
  const isTouch = event.type.startsWith('touch');
  const point = isTouch ? (event.changedTouches?.[0] || event.touches?.[0]) : event;
  if (!point) return;
  const x = point.clientX - rect.left, y = point.clientY - rect.top;
  const target = doc.elementFromPoint(x, y) || doc.body || doc.documentElement;
  if (!target) return;

  const mouseInit = {
    bubbles: true, cancelable: true, composed: true, view: win,
    clientX: x, clientY: y, screenX: point.screenX, screenY: point.screenY,
    button: event.button ?? 0, buttons: event.buttons ?? (event.type === 'touchend' ? 0 : 1),
    movementX: event.movementX ?? 0, movementY: event.movementY ?? 0,
    ctrlKey: event.ctrlKey, shiftKey: event.shiftKey, altKey: event.altKey, metaKey: event.metaKey,
  };

  if (event.type.startsWith('pointer') && win.PointerEvent) {
    target.dispatchEvent(new win.PointerEvent(event.type, { ...mouseInit, pointerId: event.pointerId, pointerType: event.pointerType, isPrimary: event.isPrimary, width: event.width, height: event.height, pressure: event.pressure }));
  } else if (event.type === 'wheel') {
    target.dispatchEvent(new win.WheelEvent('wheel', { ...mouseInit, deltaX: event.deltaX, deltaY: event.deltaY, deltaZ: event.deltaZ, deltaMode: event.deltaMode }));
  } else if (isTouch) {
    if (win.TouchEvent && win.Touch) {
      const toTouches = (list) => Array.from(list || []).map(touch => new win.Touch({
        identifier: touch.identifier, target, clientX: touch.clientX - rect.left, clientY: touch.clientY - rect.top,
        screenX: touch.screenX, screenY: touch.screenY, radiusX: touch.radiusX, radiusY: touch.radiusY, force: touch.force,
      }));
      target.dispatchEvent(new win.TouchEvent(event.type, {
        bubbles: true, cancelable: true, composed: true, view: win,
        touches: toTouches(event.touches), targetTouches: toTouches(event.touches), changedTouches: toTouches(event.changedTouches),
      }));
    }
    if (event.type === 'touchstart' || event.type === 'touchmove') {
      target.dispatchEvent(new win.MouseEvent('mousemove', mouseInit));
    }
  } else {
    target.dispatchEvent(new win.MouseEvent(event.type, mouseInit));
  }
}

// interaction.click: "next" | "random" switches background when empty dashboard space is clicked.
// A click counts only on the dashboard itself, not on a card, control, dialog, header or sidebar.
const nonBackgroundTags = /^(HA-CARD|HUI-CARD|HA-DIALOG|HA-MORE-INFO-DIALOG|HA-SIDEBAR|HA-BUTTON|HA-ICON-BUTTON|HA-MENU-BUTTON|MWC-BUTTON|BUTTON|A|INPUT|TEXTAREA|SELECT|LABEL)$/;
let clickSwitchInstalled = false;

function isBackgroundClick(event) {
  const path = event.composedPath();
  if (!path.some(el => el?.tagName === 'HUI-ROOT')) return false;
  return !path.some(el => el?.tagName && (nonBackgroundTags.test(el.tagName) || el.classList?.contains('header') || el.classList?.contains('edit-mode')));
}

function installClickSwitch() {
  if (clickSwitchInstalled) return;
  clickSwitchInstalled = true;
  window.addEventListener('click', (event) => {
    const mode = rootPluginConfig?.interaction?.click;
    if (!mode || !event.isTrusted || event.button !== 0 || frameSwapsPending > 0 || !isBackgroundClick(event)) return;
    isDebug ? console.log("click switch: " + mode) : null;
    window.bgMediaGovernor(mode === 'random' ? 'random' : 'forward');
  }, { capture: true, passive: true });
}

function installInteractionRelay() {
  if (interactionRelayInstalled) return;
  interactionRelayInstalled = true;
  isDebug ? console.log("installInteractionRelay: Called") : null;

  let pendingMoves = new Map();
  const flushMoves = () => {
    const iframe = getActiveBackgroundIframe();
    iframe && pendingMoves.forEach(event => relayEventToBackground(event, iframe));
    pendingMoves.clear();
  };

  const onInput = (event) => {
    const iframe = getActiveBackgroundIframe();
    if (!event.isTrusted || document.hidden || !iframe?.dataset.mouse?.split(' ').includes(getMouseEventGroup(event.type))) return;
    try {
      if (mouseMoveEvents.includes(event.type)) {
        pendingMoves.size == 0 && requestAnimationFrame(flushMoves);
        pendingMoves.set(event.type, event);
      } else {
        relayEventToBackground(event, iframe);
      }
    } catch (error) {
      isDebug ? console.log("installInteractionRelay: Failed to relay " + event.type, error) : null;
    }
  };

  Object.values(mouseEventGroups).flat().forEach(type => window.addEventListener(type, onInput, { capture: true, passive: true }));
}

// Webcam motion tracking, no model: frames are shrunk to 64x48 greyscale, compared, then discarded.
const gestureDefaults = { mirror: true, sensitivity: 0.5, dwell: 800, cursor: true };
const gestureFrame = { width: 64, height: 48 };
const gestureFps = 15;
const gestureIdleStop = 10000;
let gestureState = null;

function resolveGestureConfig(value) {
  if (!value) return false;
  return { ...gestureDefaults, ...(typeof value === 'object' ? value : {}) };
}

function relayGestureEvent(type, extra = {}) {
  const iframe = getActiveBackgroundIframe();
  const group = type === 'dblclick' ? 'click' : getMouseEventGroup(type);
  if (!iframe?.dataset.mouse?.split(' ').includes(group)) return;
  const { x, y, grabbing } = gestureState;
  relayEventToBackground({
    type, clientX: x, clientY: y, screenX: x, screenY: y,
    pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: grabbing ? 1 : 0, ...extra,
  }, iframe);
}

function createGestureCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'bg-animation-gesture-cursor';
  cursor.style.cssText = 'position: fixed; left: 0; top: 0; width: 28px; height: 28px; margin: -14px 0 0 -14px; border-radius: 50%; pointer-events: none; z-index: 2147483647; opacity: 0; transition: opacity 300ms, transform 80ms linear; box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.85), 0 0 8px rgba(0, 0, 0, 0.5);';
  document.body.appendChild(cursor);
  return cursor;
}

function updateGestureCursor(now, settings) {
  const { cursor, x, y, active, grabbing, stillSince, lastMotion } = gestureState;
  if (!cursor) return;
  const progress = active ? Math.min(1, (now - stillSince) / settings.dwell) : 0;
  cursor.style.transform = `translate(${x}px, ${y}px) scale(${grabbing ? 0.7 : 1})`;
  cursor.style.background = `conic-gradient(rgba(255, 255, 255, 0.6) ${progress * 360}deg, rgba(255, 255, 255, 0.1) 0deg)`;
  cursor.style.opacity = now - lastMotion < 3000 ? '1' : '0';
}

function trackGestureFrame() {
  const settings = rootPluginConfig?.interaction?.gesture;
  const now = performance.now();
  if (!gestureState || !settings) return;
  if (!getActiveBackgroundIframe()) {
    if (now - gestureState.lastBackground > gestureIdleStop) stopGestureTracking();
    return;
  }
  gestureState.lastBackground = now;

  const { width, height } = gestureFrame;
  gestureState.context.drawImage(gestureState.video, 0, 0, width, height);
  const pixels = gestureState.context.getImageData(0, 0, width, height).data;
  const frame = new Uint8Array(width * height);
  for (let i = 0; i < frame.length; i++) {
    frame[i] = (pixels[i * 4] * 77 + pixels[i * 4 + 1] * 150 + pixels[i * 4 + 2] * 29) >> 8;
  }
  const previous = gestureState.previous;
  gestureState.previous = frame;
  if (!previous) return;

  const threshold = 60 - Math.min(1, Math.max(0, settings.sensitivity)) * 40;
  let count = 0, sumX = 0, sumY = 0;
  for (let i = 0; i < frame.length; i++) {
    if (Math.abs(frame[i] - previous[i]) > threshold) {
      count++;
      sumX += i % width;
      sumY += (i / width) | 0;
    }
  }

  const moving = count > frame.length * 0.01 && count < frame.length * 0.5;
  if (moving) {
    let cx = sumX / count / (width - 1), cy = sumY / count / (height - 1);
    if (settings.mirror) cx = 1 - cx;
    gestureState.x += (cx * window.innerWidth - gestureState.x) * 0.4;
    gestureState.y += (cy * window.innerHeight - gestureState.y) * 0.4;
    gestureState.edge = cx < 0.08 || cx > 0.92 || cy < 0.08 || cy > 0.92;
    gestureState.active = true;
    gestureState.acted = false;
    gestureState.stillSince = now;
    gestureState.lastMotion = now;
    relayGestureEvent('pointermove');
    relayGestureEvent('mousemove');
    detectGestureSwipe(cx, cy, now);
  } else if (gestureState.active) {
    handleGestureStill(now, settings);
  }
  updateGestureCursor(now, settings);
}

function detectGestureSwipe(cx, cy, now) {
  const history = gestureState.history;
  history.push({ cx, cy, now });
  while (history.length && now - history[0].now > 300) history.shift();
  const dx = cx - history[0].cx, dy = cy - history[0].cy;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 0.35 || (Math.abs(dx) < 2 * Math.abs(dy) && Math.abs(dy) < 2 * Math.abs(dx))) return;
  const horizontal = Math.abs(dx) > Math.abs(dy);
  relayGestureEvent('wheel', { deltaX: horizontal ? Math.sign(dx) * 300 : 0, deltaY: horizontal ? 0 : Math.sign(dy) * 300, deltaZ: 0, deltaMode: 0 });
  history.length = 0;
  gestureState.active = false;
}

function handleGestureStill(now, settings) {
  const still = now - gestureState.stillSince;
  if (gestureState.grabbing) {
    if (still >= settings.dwell) {
      relayGestureEvent('pointerup');
      relayGestureEvent('mouseup');
      gestureState.grabbing = false;
      gestureState.active = false;
    }
    return;
  }
  if (gestureState.edge) {
    gestureState.active = false;
    return;
  }
  if (!gestureState.acted && still >= settings.dwell) {
    gestureState.acted = true;
    ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(type => relayGestureEvent(type));
    if (now - gestureState.lastClick < settings.dwell * 2.5) relayGestureEvent('dblclick');
    gestureState.lastClick = now;
  } else if (still >= settings.dwell * 2.5) {
    relayGestureEvent('pointerdown');
    relayGestureEvent('mousedown');
    gestureState.grabbing = true;
    gestureState.active = false;
  }
}

async function startGestureTracking() {
  if (gestureState || document.hidden) return;
  if (!navigator.mediaDevices?.getUserMedia) {
    console.warn("startGestureTracking: Camera access needs HTTPS");
    return;
  }
  gestureState = { starting: true };
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 160, height: 120, frameRate: gestureFps, facingMode: 'user' }, audio: false });
    const video = Object.assign(document.createElement('video'), { muted: true, playsInline: true, srcObject: stream });
    await video.play();
    const canvas = Object.assign(document.createElement('canvas'), gestureFrame);
    const now = performance.now();
    gestureState = {
      stream, video, context: canvas.getContext('2d', { willReadFrequently: true }),
      cursor: rootPluginConfig.interaction.gesture.cursor ? createGestureCursor() : null,
      previous: null, history: [], x: window.innerWidth / 2, y: window.innerHeight / 2,
      active: false, acted: false, grabbing: false, edge: false,
      stillSince: now, lastMotion: 0, lastClick: 0, lastBackground: now,
    };
    gestureState.timer = setInterval(trackGestureFrame, 1000 / gestureFps);
    isDebug ? console.log("startGestureTracking: Camera on") : null;
  } catch (error) {
    gestureState = null;
    console.warn("startGestureTracking: Camera unavailable", error);
  }
}

function stopGestureTracking() {
  if (!gestureState || gestureState.starting) return;
  clearInterval(gestureState.timer);
  gestureState.stream.getTracks().forEach(track => track.stop());
  gestureState.cursor?.remove();
  gestureState = null;
  isDebug ? console.log("stopGestureTracking: Camera off") : null;
}

function syncGestureTracking() {
  if (!syncGestureTracking.listening) {
    syncGestureTracking.listening = true;
    document.addEventListener('visibilitychange', syncGestureTracking);
  }
  if (rootPluginConfig?.interaction?.gesture && !document.hidden) startGestureTracking();
  else stopGestureTracking();
}

function getCurrentViewPath() {
  return window.location.pathname.split('/')[2];
}

function getPlaylistIndex() {
  return playlistIndexes[rootPluginConfig?.background?.view[getCurrentViewPath()] ? "view" : "global"];
}

window.bgMediaGovernor = function (action, secondary) {
  let currentViewPath = getCurrentViewPath();
  let playlistIndex = getPlaylistIndex();
  let currentPlaylist = rootPluginConfig?.background?.view[currentViewPath] ? rootPluginConfig?.background?.view[currentViewPath] : rootPluginConfig?.background?.global

  if (currentPlaylist.length == 1) {
    isDebug ? console.log("Card: Playlist only has one item, skipping interval.") : null;
    return;
  }
  switch (action) {
    case 'back':
      playlistIndex.next = playlistIndex.current - 1 < 0 ? currentPlaylist.length - 1 : playlistIndex.current - 1;
      startPlaylistInterval(currentPlaylist)
      break;
    case 'toggle':
      isDebug ? console.log("Toggle") : null;
      document.dispatchEvent(new CustomEvent('mediaTickerUpdate', { detail: { message: { "packageConfig": currentPlaylist[playlistIndex.current], "packageManifest": processedPackageManifests[currentPlaylist[playlistIndex.current].id] } } }));
      if (window.__global_minterval) {
        clearTimeout(window.__global_minterval);
        playlistIndex.timeout = false;
      }
      break;
    case 'forward':
      playlistIndex.next = (playlistIndex.current + 1) % currentPlaylist.length;
      startPlaylistInterval(currentPlaylist)
      break;
    case 'random': {
      // Any background except the one showing.
      const pick = Math.floor(Math.random() * (currentPlaylist.length - 1));
      playlistIndex.next = pick >= playlistIndex.current ? pick + 1 : pick;
      startPlaylistInterval(currentPlaylist)
      break;
    }
    case 'play_track':
      if (!secondary) {
        isDebug ? console.log("No track id provided, skipping") : null;
        return;
      }
      let track = currentPlaylist.findIndex(track => track.id == secondary);
      if (track == -1) {
        isDebug ? console.log("Track not found in playlist, skipping") : null;
        return;
      }
      playlistIndex.next = currentPlaylist.findIndex(track => track.id == secondary);
      startPlaylistInterval(currentPlaylist)
      break;
    default:
      break;
  }
};

async function startPlaylistInterval(currentPlaylist) {
  isDebug ? console.log("startPlaylistInterval: Setup playlist Int") : null;
  let playlistIndex = getPlaylistIndex();
  let currentPlaylistTrack = currentPlaylist[playlistIndex.next]
  let duration = currentPlaylistTrack?.duration ? currentPlaylistTrack.duration : rootPluginConfig.duration;
  let packageManifest = await getPackageManifest(currentPlaylistTrack);
  let processedPackageManifest = await processPackageManifest(currentPlaylistTrack, packageManifest);
  processedPackageManifests[currentPlaylistTrack.id] = processedPackageManifest;
  await processBackgroundFrame(currentPlaylistTrack, processedPackageManifest);

  document.dispatchEvent(new CustomEvent('mediaTickerUpdate', { detail: { message: { "packageConfig": currentPlaylistTrack, "packageManifest": processedPackageManifest } } }));

  playlistIndex.current = playlistIndex.next;
  playlistIndex.next = (playlistIndex.next + 1) % currentPlaylist.length;

  if (playlistIndex.current == playlistIndex.next) {
    isDebug ? console.log("startPlaylistInterval: Playlist only has one item, skipping interval.") : null;
    return;
  }

  if (window.__global_minterval) {
    clearTimeout(window.__global_minterval);
  }

  if (duration !== 0) {
    window.__global_minterval = setTimeout(() => {
      startPlaylistInterval(currentPlaylist)
    }, duration)
  }

  playlistIndex.timeout = true

}

async function initializeStagePlaylists() {
  viewPath = getCurrentViewPath();
  isDebug ? console.log(`initializeStagePlaylists: Current viewpath=${viewPath}`) : null;

  if (rootPluginConfig.background.view[viewPath] || rootPluginConfig.background.global) {
    let currentPlaylist = sortArray(rootPluginConfig?.background?.view[viewPath] ? rootPluginConfig?.background?.view[viewPath] : rootPluginConfig?.background?.global, rootPluginConfig.sort);

    currentPlaylist = currentPlaylist.filter(track => {
      let trackExists = galleryRootManifest.packages.some(manifest => manifest.id === track.id);
      if (!trackExists) {
        isDebug ? console.log(`initializeStagePlaylists: ${track.id} does not exist in the manifest and has been removed.`) : null;
      }

      let deviceConditions = true;
      let userConditions = true;

      if (track.conditions?.exclude_devices && track.conditions?.include_devices) {
        isDebug ? console.log(`initializeStagePlaylists: ${track.id} has both excludeDevice and includeDevice conditions, this is not supported.`) : null;
      } else if (track.conditions?.include_devices || track.conditions?.exclude_devices) {
        const userAgent = navigator.userAgent;
        const deviceMatchesPatterns = deviceKey => rootPluginConfig?.conditions?.regex_device_map?.[deviceKey]?.some(pattern => new RegExp(pattern).test(userAgent));

        if (userAgent && track.conditions?.exclude_devices && track.conditions.exclude_devices.some(deviceMatchesPatterns)) {
          isDebug ? console.log(`initializeStagePlaylists: Exclude Device match`) : null;
          deviceConditions = false;
        }

        if (userAgent && track.conditions?.include_devices && !track.conditions.include_devices.some(deviceMatchesPatterns)) {
          isDebug ? console.log(`initializeStagePlaylists: Include Device no match`) : null;
          deviceConditions = false;
        }
      }

      if (track.conditions?.exclude_users && track.conditions?.include_users) {
        isDebug ? console.log(`initializeStagePlaylists: ${track.id} has both excludeUsers and includeUsers conditions, this is not supported.`) : null;
      } else if (track.conditions?.include_users || track.conditions?.exclude_users) {
        const userName = lovelaceUI.haMainElement?.host?.hass?.user?.name;
        if (userName) {
          if (track.conditions?.exclude_users?.includes(userName)) {
            isDebug ? console.log(`initializeStagePlaylists: ${track.id} excluded due to user condition.`) : null;
            userConditions = false;
          }
          if (track.conditions?.include_users && !track.conditions.include_users.includes(userName)) {
            isDebug ? console.log(`initializeStagePlaylists: ${track.id} not included due to user condition.`) : null;
            userConditions = false;
          }
        }
      }
      isDebug ? console.log(`initializeStagePlaylists: ${track.id} trackExists=${trackExists}, deviceConditions=${deviceConditions}, userConditions=${userConditions}`) : null;
      return trackExists && deviceConditions && userConditions;
    });

    if (currentPlaylist.length === 0) {
      isDebug ? console.error("initializeStagePlaylists: No valid tracks found after filtering, unable to continue.") : null;
      toggleLovelaceStyle(false);
      lovelaceUI?.bgRootElement?.remove();
      if (window.__global_minterval) {
        clearTimeout(window.__global_minterval);
      }
      return;
    }

    if (window.__global_minterval) {
      clearTimeout(window.__global_minterval);
    }

    toggleLovelaceStyle(true);
    initializeBackgroundElements()
    startPlaylistInterval(currentPlaylist);

  } else {
    isDebug ? console.error("initializeStagePlaylists: initializeStagePlaylists: No backgrounds found in the user config.") : null;
    toggleLovelaceStyle(false);
    lovelaceUI?.bgRootElement?.remove();
    if (window.__global_minterval) {
      clearTimeout(window.__global_minterval);
    }
  }
}

async function initializeObservers() {
  isDebug ? console.log("initializeObservers: called") : null;

  if (domObserver.haMainElement) {
    domObserver.haMainElement.disconnect();
  }

  domObserver.haMainElement = new MutationObserver((mutations) => {
    mutations.forEach(function (mutation) {
      if (mutation.addedNodes.length > 0) {
        uiWriteDelay = setTimeout(() => {
          isDebug ? console.log("initializeObservers: haMainElement ") : null;
          initialize();
        }, 200);
      }
    });
  });

  domObserver.haMainElement.observe(lovelaceUI.haMainElement, {
    characterData: true,
    childList: true,
    subtree: true,
    characterDataOldValue: true
  });

  if (domObserver.viewElement) {
    domObserver.viewElement.disconnect();
  }

  domObserver.viewElement = new MutationObserver((mutations) => {
    for (let mutation of mutations) {
      if (mutation.removedNodes) {
        mutation.removedNodes.forEach(async (removedNode) => {
          isDebug ? console.log("initializeObservers: viewElement mutation") : null;
          if (rootPluginConfig?.background?.view[getCurrentViewPath()] || rootPluginConfig?.background?.global) {
            isDebug ? console.log("initializeObservers: Background for this view or global exists, initializing.") : null;
            await initializeStagePlaylists();
          } else {
            isDebug ? console.log("initializeObservers: No background for this view, removing styles and stopping interval.") : null;
            toggleLovelaceStyle(false);
            [lovelaceUI?.bgRootElement, lovelaceUI?.rootStyleElement].forEach(el => el?.remove());
          }
          if (removedNode === lovelaceUI.viewElement) {
            observer.disconnect();
          }
        });
      }
    }
  });

  domObserver.viewElement.observe(lovelaceUI.viewElement, {
    characterData: true,
    childList: true,
    subtree: true,
    characterDataOldValue: true
  });

  if (domObserver.panelElement) {
    domObserver.panelElement.disconnect();
  }

  domObserver.panelElement = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.removedNodes.length > 0) {
        if (mutation.removedNodes[0].nodeName.toLowerCase() == "hui-editor") {
          uiWriteDelay = setTimeout(() => {
            isDebug ? console.log("initializeObservers: hui-editor") : null;
            initialize();
          }, 200);
        }
      }
    });
  });

  domObserver.panelElement.observe(lovelaceUI.panelElement, {
    characterData: true,
    childList: true,
    subtree: true,
    characterDataOldValue: true
  });

  if (domObserver.huiRootElement) {
    domObserver.huiRootElement.disconnect();
  }

  domObserver.huiRootElement = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.addedNodes.length > 0) {
        isDebug ? console.log("initializeObservers: panelElement huiRootElement") : null;
      }
    });
  });

  domObserver.huiRootElement.observe(lovelaceUI.huiRootElement, {
    characterData: true,
    childList: true,
    subtree: true,
    characterDataOldValue: true
  });
}

async function initialize() {
  let initializeLovelaceVars = initializeLovelaceVariables()
  isDebug = lovelaceUI?.lovelaceObject?.config["bg-animation"]?.debug ?? isDebug;
  isDebug ? console.log(`initialize plugin: ${pluginVersion}`) : null;
  if (initializeLovelaceVars == true) {
    await initializeObservers();
  } else {
    isDebug ? console.log("initialize: Failed to initialize lovelace variables from this view.") : null;
  }

  isDebug ? console.log("initialize: after") : null;

  if (initializeLovelaceVars == true && lovelaceUI.lovelaceObject.config["bg-animation"]) {
    initializeRuntimeVariables();
    installInteractionRelay();
    installClickSwitch();
    syncGestureTracking();
    await setPlaylistIndexes();
    await getGalleryRootManifest();
    await initializeStagePlaylists();
  }
};

initialize();

class LovelaceBgAnimation extends HTMLElement {
  constructor() {
    super();
    if (rootPluginConfig !== undefined) {
      this.styles = `
      @import url('${lovelaceUI.pluginAssetPath}/src/css/fontawesome.min.css');
      @import url('${lovelaceUI.pluginAssetPath}/src/css/regular.min.css');
      @import url('${lovelaceUI.pluginAssetPath}/src/css/solid.min.css');
      @font-face {
        font-family: 'Chivo Mono';
        font-style: normal;
        font-weight: 500;
        src: local('Chivo Mono'), url('${lovelaceUI.pluginAssetPath}/src/webfonts/ChivoMono[wght].woff') format('woff');
    }
    @font-face {
        font-family: 'Chivo Mono';
        font-style: italic;
        font-weight: 500;
        src: local('Chivo Mono'), url('${lovelaceUI.pluginAssetPath}/src/webfonts/ChivoMono-Italic[wght].woff') format('woff');
    }
      `;
    }
  }

  static get properties() {
    return { hass: {}, config: {} }
  }

  connectedCallback() {
    if (this._onTicker) document.addEventListener('mediaTickerUpdate', this._onTicker);
    const styleElement = document.getElementById('lovelace-bg-animation-rootStyle');
    if (!styleElement) {
      const newStyleElement = document.createElement('style');
      newStyleElement.id = 'lovelace-bg-animation-rootStyle';
      newStyleElement.textContent = this.styles;
      document.head.appendChild(newStyleElement);
    }
  }
  disconnectedCallback() {
    // Home Assistant rebuilds cards on view changes and edits; a listener left on document keeps every old card alive.
    if (this._onTicker) document.removeEventListener('mediaTickerUpdate', this._onTicker);
  }
  getCardConfig() {
    return {
      "ticker": {
        "labels": this.config.labels ?? {
          "name": {
            show: true, style: false, name: "Name"
          },
          "description": {
            show: true, style: false, name: " / "
          },
          "author": {
            show: true, style: false, name: "Author"
          }
        },
        "speed": this.config.speed ?? 60, "show": this.config.show ?? true, "style": this.config.style ?? false,
      }
    }
  }

  set hass(hass) {
    if (rootPluginConfig !== undefined) {
      if (!this.content) {
        this.innerHTML = `<style>${this.styles}</style><link rel="stylesheet" href="${lovelaceUI.pluginAssetPath}/src/css/card.css"><ha-card><div class="card-content"><div class="media-player"><button class="control-button" id="back"><i class="fas fa-backward"></i></button><button class="control-button" id="toggle"><i class="fas fa-play"></i></button><div class="media-name-container">Unknown</div><button class="control-button" id="forward"><i class="fas fa-forward"></i></button></div></div></ha-card>`;
        this.content = this.querySelector("div");
        this.content.querySelectorAll('.control-button').forEach(button => {
          button.addEventListener('click', () => {
            window.bgMediaGovernor(button.id);
          });
        });

        this._onTicker = (e) => {
          let packageConfig = e.detail.message.packageConfig;
          let packageManifest = e.detail.message.packageManifest;
          let cardConfig = this.getCardConfig();
          let playlistIndex = getPlaylistIndex();
          let mediaInfo = `
            <div class="media-ticker">
              ${cardConfig?.ticker?.labels?.name?.show ? `<span class="soft" ${cardConfig?.ticker?.labels?.name?.style ? 'style="' + cardConfig?.ticker?.labels?.name?.style + '"' : ''}>${cardConfig?.ticker?.labels?.name?.name ?? "Name: "}</span> ${packageManifest.metadata?.name ?? packageConfig.id}` : ''}
              ${cardConfig?.ticker?.labels?.description?.show ? `<span class="soft" ${cardConfig?.ticker?.labels?.description?.style ? 'style="' + cardConfig?.ticker?.labels?.description?.style + '"' : ''}>${cardConfig?.ticker?.labels?.description?.name ?? "Description: "}</span> ${packageManifest.metadata?.description ?? "No description available."}` : ''}
              ${cardConfig?.ticker?.labels?.author?.show ? `<span class="soft" ${cardConfig?.ticker?.labels?.author?.style ? 'style="' + cardConfig?.ticker?.labels?.author?.style + '"' : ''}>${cardConfig?.ticker?.labels?.author?.name ?? "Author: "}</span> ${packageManifest.metadata?.author ?? "Unknown"}` : ''}</i>
            </div>
        `;

          let toggleButton = this.content.querySelector('.media-player #toggle');
          if (toggleButton) {
            toggleButton.innerHTML = `<i class="toggle-button fa ${playlistIndex?.timeout == false ? 'fa-pause' : 'fa-play'}"></i>`;
          }

          this.content.querySelector('.media-name-container').innerHTML = mediaInfo;
          var tickerSelector = this.content.querySelector('.media-ticker');
          var tickerLength = tickerSelector.offsetWidth;
          var timeTaken = tickerLength / cardConfig?.ticker?.speed ?? 60;
          tickerSelector.style.animationDuration = timeTaken + "s";
        };
        if (this.isConnected) document.addEventListener('mediaTickerUpdate', this._onTicker);

      }
    }
  }
  setConfig(config) {
    this.config = config;
  }

  getCardSize() {
    return 1;
  }
  static getStubConfig() {
    return { "type": "custom:lovelace-bg-animation" }
  }
}
customElements.define('lovelace-bg-animation', LovelaceBgAnimation);
window.customCards = window.customCards || [];
window.customCards.push({ type: "lovelace-bg-animation", name: "Lovelace BG Animation", preview: true, documentationURL: "https://github.com/ibz0q/lovelace-bg-animation" });