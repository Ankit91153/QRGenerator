import React, { useEffect, useRef, useState } from "react";
import QRCodeStyling from "qr-code-styling";
import QRBorderPlugin from "qr-border-plugin";
import { ADVANCED_QR_DEFAULTS, UI_LABELS } from "./constant";

export default function QRCodeGenerator({
  data: initialData = ADVANCED_QR_DEFAULTS.data,
  width: initialWidth = ADVANCED_QR_DEFAULTS.width,
  height: initialHeight = ADVANCED_QR_DEFAULTS.height,
  margin: initialMargin = ADVANCED_QR_DEFAULTS.margin,
  image: initialImage = ADVANCED_QR_DEFAULTS.image,
  licenseKey = "key",
}) {
  // State for all dynamic properties
  const [config, setConfig] = useState({
    data: initialData,
    width: initialWidth,
    height: initialHeight,
    margin: initialMargin,
    image: initialImage,
    dotsColor: ADVANCED_QR_DEFAULTS.dotsColor,
    backgroundColor: ADVANCED_QR_DEFAULTS.backgroundColor,
    topText: ADVANCED_QR_DEFAULTS.topText,
    bottomText: ADVANCED_QR_DEFAULTS.bottomText,
    fontSize: ADVANCED_QR_DEFAULTS.fontSize,
    imageSize: ADVANCED_QR_DEFAULTS.imageSize,
    imageMargin: ADVANCED_QR_DEFAULTS.imageMargin,
    borderThickness: ADVANCED_QR_DEFAULTS.borderThickness,
    borderInnerThickness: ADVANCED_QR_DEFAULTS.borderInnerThickness,
    borderOuterThickness: ADVANCED_QR_DEFAULTS.borderOuterThickness,
    cornerType: ADVANCED_QR_DEFAULTS.cornerType,
    dotType: ADVANCED_QR_DEFAULTS.dotType,
    shape: ADVANCED_QR_DEFAULTS.shape,
    errorCorrectionLevel: ADVANCED_QR_DEFAULTS.errorCorrectionLevel,
    hideBackgroundDots: ADVANCED_QR_DEFAULTS.hideBackgroundDots,
    enableLogo: ADVANCED_QR_DEFAULTS.enableLogo,
  });
  const containerRef = useRef(null);
  const qrRef = useRef(null);

  useEffect(() => {
    const options = {
      shape: config.shape,
      type: "svg",
      width: config.width,
      height: config.height,
      margin: config.margin,
      data: config.data,
      qrOptions: {
        errorCorrectionLevel: config.errorCorrectionLevel,
      },
      dotsOptions: {
        type: config.dotType,
        color: config.dotsColor,
      },
      backgroundOptions: {
        round: 1,
        color: config.backgroundColor,
      },
      cornersSquareOptions: {
        type: config.cornerType,
        color: config.dotsColor,
      },
      cornersDotOptions: {
        type: "dot",
        color: config.dotsColor,
      },
    };

    // Only add image and imageOptions if logo is enabled
    if (config.enableLogo && config.image) {
      options.image = config.image;
      options.imageOptions = {
        crossOrigin: "anonymous",
        margin: config.imageMargin,
        imageSize: config.imageSize,
        hideBackgroundDots: config.hideBackgroundDots,
      };
    }

    const extensionOptions = {
      round: 1,
      thickness: config.borderThickness,
      color: config.backgroundColor,
      decorations: {
        top: {
          type: "text",
          value: config.topText,
          style: `font: ${config.fontSize}px sans-serif; fill: ${config.dotsColor};`,
        },
        bottom: {
          type: "text",
          value: config.bottomText,
          style: `font: ${config.fontSize}px sans-serif; fill: ${config.dotsColor};`,
        },
      },
      borderInner: {
        color: config.dotsColor,
        thickness: config.borderInnerThickness,
      },
      borderOuter: {
        color: config.backgroundColor,
        thickness: config.borderOuterThickness,
      },
    };

    const qrCode = new QRCodeStyling(options);

    try {
      const plugin =
        QRBorderPlugin && (QRBorderPlugin.default || QRBorderPlugin);
      if (typeof plugin === "function") {
        qrCode.applyExtension(plugin(extensionOptions));
        if (plugin.setKey) plugin.setKey(licenseKey);
        else if (QRBorderPlugin && QRBorderPlugin.setKey)
          QRBorderPlugin.setKey(licenseKey);
      }
    } catch (err) {
      console.warn("QR border plugin could not be applied:", err);
    }

    if (containerRef.current) {
      containerRef.current.innerHTML = "";
      qrCode.append(containerRef.current);

      // small delay to ensure SVG appended & rendered
      setTimeout(() => {
        try {
          const svg = containerRef.current.querySelector("svg");
          if (!svg) return;

          const svgBox = svg.getBBox();
          const W = svgBox.width;
          const H = svgBox.height;

          // Find candidate elements that contain corner patterns:
          // choose any svg child elements (g, path, rect) that have bbox center near corners
          const candidateEls = Array.from(svg.querySelectorAll("g, path, rect"))
            .map((el) => {
              try {
                const b = el.getBBox();
                return {
                  el,
                  b,
                  area: b.width * b.height,
                  cx: b.x + b.width / 2,
                  cy: b.y + b.height / 2,
                };
              } catch {
                return null;
              }
            })
            .filter(Boolean);

          // helper: check if center is near one of the three corner zones
          const isNearCorner = ({ cx, cy }) => {
            const marginRatio = 0.28; // how close to corner (tweak)
            const left = cx < W * marginRatio;
            const right = cx > W * (1 - marginRatio);
            const top = cy < H * marginRatio;
            const bottom = cy > H * (1 - marginRatio);
            // three corners: top-left, top-right, bottom-left
            return (left && top) || (right && top) || (left && bottom);
          };

          // filter to elements near corners
          const cornerCandidates = candidateEls.filter(isNearCorner);

          // group candidates by which corner they belong to (top-left, top-right, bottom-left)
          const cornerGroups = { tl: [], tr: [], bl: [] };
          cornerCandidates.forEach((c) => {
            const { cx, cy } = c;
            if (cx < W / 2 && cy < H / 2) cornerGroups.tl.push(c);
            else if (cx >= W / 2 && cy < H / 2) cornerGroups.tr.push(c);
            else if (cx < W / 2 && cy >= H / 2) cornerGroups.bl.push(c);
          });

          // for each corner pick the largest element (likely the finder)
          const chosen = [];
          ["tl", "tr", "bl"].forEach((k) => {
            const arr = cornerGroups[k];
            if (!arr || arr.length === 0) return;
            arr.sort((a, b) => b.area - a.area);
            chosen.push(arr[0]);
          });

          // scale them down a bit
          const cornerScale = 0.84; // 0.6..0.95 - tweak this to make finders smaller/larger
          chosen.forEach((c) => {
            if (!c) return;
            const { el, b } = c;
            // compute center
            const cx = b.x + b.width / 2;
            const cy = b.y + b.height / 2;
            // compose transform to scale around center
            // preserve existing transforms by prepending our transform
            const scaleTransform = `translate(${cx} ${cy}) scale(${cornerScale}) translate(${-cx} ${-cy})`;
            const prev = el.getAttribute("transform") || "";
            el.setAttribute("transform", `${scaleTransform} ${prev}`);
            // mark processed so we don't do it twice
            el.setAttribute("data-corner-scaled", "true");
          });
        } catch (err) {
          // swallow errors (post-processing optional)
          // eslint-disable-next-line no-console
          console.warn("QR corner postprocessing failed:", err);
        }
      }, 50); // small timeout
    }

    qrRef.current = qrCode;

    return () => {
      if (containerRef.current) containerRef.current.innerHTML = "";
    };
  }, [config, licenseKey]);

  const handleDownload = (extension = "svg") => {
    if (qrRef.current) qrRef.current.download({ name: "qr-code", extension });
  };

  const handleConfigChange = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleConfigChange("image", e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            QR Code Generator
          </h1>
          <p className="text-gray-600">
            Create beautiful, customizable QR codes with ease
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Configuration Form */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-2xl shadow-xl p-6 h-fit">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <svg
                  className="w-6 h-6 mr-2 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"
                  />
                </svg>
                Configuration
              </h2>

              {/* Basic Settings */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                  📝 Basic Settings
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {UI_LABELS.DATA_URL}
                    </label>
                    <textarea
                      value={config.data}
                      onChange={(e) =>
                        handleConfigChange("data", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                      rows="3"
                      placeholder="Enter URL or text data"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {UI_LABELS.WIDTH}
                      </label>
                      <input
                        type="number"
                        value={config.width}
                        onChange={(e) =>
                          handleConfigChange("width", parseInt(e.target.value))
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        min="200"
                        max="1000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {UI_LABELS.HEIGHT}
                      </label>
                      <input
                        type="number"
                        value={config.height}
                        onChange={(e) =>
                          handleConfigChange("height", parseInt(e.target.value))
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        min="200"
                        max="1000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {UI_LABELS.MARGIN}:{" "}
                      <span className="text-blue-600 font-semibold">
                        {config.margin}px
                      </span>
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="150"
                      value={config.margin}
                      onChange={(e) =>
                        handleConfigChange("margin", parseInt(e.target.value))
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>
                </div>
              </div>

              {/* Logo Settings */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                  🖼️ Logo Settings
                </h3>

                <div className="space-y-4">
                  {/* Enable/Disable Logo Toggle */}
                  <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                    <input
                      type="checkbox"
                      id="enableLogo"
                      checked={config.enableLogo}
                      onChange={(e) =>
                        handleConfigChange("enableLogo", e.target.checked)
                      }
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <label
                      htmlFor="enableLogo"
                      className="text-sm font-medium text-gray-700"
                    >
                      Enable Logo in QR Code
                    </label>
                    <div className="ml-auto">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        config.enableLogo 
                          ? "bg-green-100 text-green-800" 
                          : "bg-gray-100 text-gray-800"
                      }`}>
                        {config.enableLogo ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                  </div>

                  {config.enableLogo && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Upload Logo
                        </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Logo URL
                    </label>
                    <input
                      type="url"
                      value={config.image}
                      onChange={(e) =>
                        handleConfigChange("image", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter image URL"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Logo Size:{" "}
                      <span className="text-blue-600 font-semibold">
                        {Math.round(config.imageSize * 100)}%
                      </span>
                    </label>
                    <input
                      type="range"
                      min="0.1"
                      max="0.8"
                      step="0.05"
                      value={config.imageSize}
                      onChange={(e) =>
                        handleConfigChange(
                          "imageSize",
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {UI_LABELS.LOGO_MARGIN}:{" "}
                      <span className="text-blue-600 font-semibold">
                        {config.imageMargin}px
                      </span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="30"
                      value={config.imageMargin}
                      onChange={(e) =>
                        handleConfigChange(
                          "imageMargin",
                          parseInt(e.target.value)
                        )
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                    <input
                      type="checkbox"
                      id="hideBackgroundDots"
                      checked={config.hideBackgroundDots}
                      onChange={(e) =>
                        handleConfigChange(
                          "hideBackgroundDots",
                          e.target.checked
                        )
                      }
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <label
                      htmlFor="hideBackgroundDots"
                      className="text-sm font-medium text-gray-700"
                    >
                      Hide Background Dots Behind Logo
                    </label>
                    <div className="ml-auto">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {config.hideBackgroundDots ? "Hidden" : "Visible"}
                      </span>
                    </div>
                  </div>
                    </>
                  )}
                </div>
              </div>

              {/* Colors */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                  🎨 Colors
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dots Color
                    </label>
                    <div className="flex gap-3 items-center">
                      <input
                        type="color"
                        value={config.dotsColor}
                        onChange={(e) =>
                          handleConfigChange("dotsColor", e.target.value)
                        }
                        className="w-16 h-12 border border-gray-300 rounded-lg cursor-pointer"
                      />
                      <input
                        type="text"
                        value={config.dotsColor}
                        onChange={(e) =>
                          handleConfigChange("dotsColor", e.target.value)
                        }
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Background Color
                    </label>
                    <div className="flex gap-3 items-center">
                      <input
                        type="color"
                        value={config.backgroundColor}
                        onChange={(e) =>
                          handleConfigChange("backgroundColor", e.target.value)
                        }
                        className="w-16 h-12 border border-gray-300 rounded-lg cursor-pointer"
                      />
                      <input
                        type="text"
                        value={config.backgroundColor}
                        onChange={(e) =>
                          handleConfigChange("backgroundColor", e.target.value)
                        }
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Settings */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                  📝 Text Settings
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Top Text
                    </label>
                    <input
                      type="text"
                      value={config.topText}
                      onChange={(e) =>
                        handleConfigChange("topText", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter top text"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bottom Text
                    </label>
                    <input
                      type="text"
                      value={config.bottomText}
                      onChange={(e) =>
                        handleConfigChange("bottomText", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter bottom text"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Font Size:{" "}
                      <span className="text-blue-600 font-semibold">
                        {config.fontSize}px
                      </span>
                    </label>
                    <input
                      type="range"
                      min="16"
                      max="50"
                      value={config.fontSize}
                      onChange={(e) =>
                        handleConfigChange("fontSize", parseInt(e.target.value))
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>
                </div>
              </div>

              {/* Style Settings */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                  ✨ Style Settings
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        QR Shape
                      </label>
                      <select
                        value={config.shape}
                        onChange={(e) =>
                          handleConfigChange("shape", e.target.value)
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      >
                        <option value="square">Square</option>
                        <option value="circle">Circle</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dot Type
                      </label>
                      <select
                        value={config.dotType}
                        onChange={(e) =>
                          handleConfigChange("dotType", e.target.value)
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      >
                        <option value="square">Square</option>
                        <option value="dots">Dots</option>
                        <option value="rounded">Rounded</option>
                        <option value="extra-rounded">Extra Rounded</option>
                        <option value="classy">Classy</option>
                        <option value="classy-rounded">Classy Rounded</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Corner Type
                      </label>
                      <select
                        value={config.cornerType}
                        onChange={(e) =>
                          handleConfigChange("cornerType", e.target.value)
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      >
                        <option value="square">Square</option>
                        <option value="dot">Dot</option>
                        <option value="extra-rounded">Extra Rounded</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Error Correction
                      </label>
                      <select
                        value={config.errorCorrectionLevel}
                        onChange={(e) =>
                          handleConfigChange(
                            "errorCorrectionLevel",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      >
                        <option value="L">Low (7%)</option>
                        <option value="M">Medium (15%)</option>
                        <option value="Q">Quartile (25%)</option>
                        <option value="H">High (30%)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Border Settings */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                  🔲 Border Settings
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Border Thickness:{" "}
                      <span className="text-blue-600 font-semibold">
                        {config.borderThickness}px
                      </span>
                    </label>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={config.borderThickness}
                      onChange={(e) =>
                        handleConfigChange(
                          "borderThickness",
                          parseInt(e.target.value)
                        )
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Inner Border:{" "}
                        <span className="text-blue-600 font-semibold">
                          {config.borderInnerThickness}px
                        </span>
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="20"
                        value={config.borderInnerThickness}
                        onChange={(e) =>
                          handleConfigChange(
                            "borderInnerThickness",
                            parseInt(e.target.value)
                          )
                        }
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Outer Border:{" "}
                        <span className="text-blue-600 font-semibold">
                          {config.borderOuterThickness}px
                        </span>
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="20"
                        value={config.borderOuterThickness}
                        onChange={(e) =>
                          handleConfigChange(
                            "borderOuterThickness",
                            parseInt(e.target.value)
                          )
                        }
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code Preview and Download */}
          <div className="lg:w-1/2">
            <div className="sticky top-6 bg-white rounded-2xl shadow-xl p-6 h-fit">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <svg
                  className="w-6 h-6 mr-2 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                Preview
              </h2>

              <div className="text-center">
                <div className="inline-block p-6 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 mb-6">
                  <div ref={containerRef} className="inline-block" />
                </div>

                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => handleDownload("svg")}
                      className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Download SVG
                    </button>

                    <button
                      onClick={() => handleDownload("png")}
                      className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Download PNG
                    </button>
                  </div>

                  <button
                    onClick={() => handleDownload("jpeg")}
                    className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-lg hover:from-yellow-600 hover:to-orange-600 transform hover:scale-105 transition-all duration-200 shadow-lg w-full sm:w-auto mx-auto"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m0 0V1a1 1 0 011-1h2a1 1 0 011 1v18a1 1 0 01-1 1H4a1 1 0 01-1-1V1a1 1 0 011-1h2a1 1 0 011 1v3z"
                      />
                    </svg>
                    Download JPEG
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
