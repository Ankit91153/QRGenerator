import { useEffect, useRef, useState } from "react";
import QRCodeStyling from "qr-code-styling";
import { SIMPLE_QR_DEFAULTS, SIMPLE_UI_LABELS } from "./constant";

const QRCodeWithLogo = ({ 
  data: initialData = SIMPLE_QR_DEFAULTS.data,
  logoUrl: initialLogoUrl = SIMPLE_QR_DEFAULTS.logoUrl
}) => {
  // State for all dynamic properties
  const [config, setConfig] = useState({
    data: initialData,
    logoUrl: initialLogoUrl,
    width: SIMPLE_QR_DEFAULTS.width,
    height: SIMPLE_QR_DEFAULTS.height,
    dotsColor: SIMPLE_QR_DEFAULTS.dotsColor,
    backgroundColor: SIMPLE_QR_DEFAULTS.backgroundColor,
    dotType: SIMPLE_QR_DEFAULTS.dotType,
    cornerSquareType: SIMPLE_QR_DEFAULTS.cornerSquareType,
    cornerSquareColor: SIMPLE_QR_DEFAULTS.cornerSquareColor,
    cornerDotColor: SIMPLE_QR_DEFAULTS.cornerDotColor,
    logoMargin: SIMPLE_QR_DEFAULTS.logoMargin,
    gradientType: SIMPLE_QR_DEFAULTS.gradientType,
    gradientRotation: SIMPLE_QR_DEFAULTS.gradientRotation,
    gradientColor1: SIMPLE_QR_DEFAULTS.gradientColor1,
    gradientColor2: SIMPLE_QR_DEFAULTS.gradientColor2,
    useGradient: SIMPLE_QR_DEFAULTS.useGradient,
    enableLogo: SIMPLE_QR_DEFAULTS.enableLogo
  });

  const qrRef = useRef(null);
  const qrCode = useRef(null);

  // Initialize QR code
  useEffect(() => {
    const qrOptions = {
      width: config.width,
      height: config.height,
      data: config.data,
      dotsOptions: {
        color: config.useGradient ? undefined : config.dotsColor,
        type: config.dotType,
        gradient: config.useGradient ? {
          type: config.gradientType,
          rotation: config.gradientRotation,
          colorStops: [
            { offset: 0, color: config.gradientColor1 },
            { offset: 1, color: config.gradientColor2 },
          ],
        } : undefined,
      },
      backgroundOptions: {
        color: config.backgroundColor,
      },
      cornersSquareOptions: {
        type: config.cornerSquareType,
        color: config.cornerSquareColor,
      },
      cornersDotOptions: {
        color: config.cornerDotColor,
      },
    };

    // Only add image and imageOptions if logo is enabled
    if (config.enableLogo && config.logoUrl) {
      qrOptions.image = config.logoUrl;
      qrOptions.imageOptions = {
        crossOrigin: "anonymous",
        margin: config.logoMargin,
      };
    }

    qrCode.current = new QRCodeStyling(qrOptions);

    if (qrRef.current) {
      qrRef.current.innerHTML = "";
      qrCode.current.append(qrRef.current);
    }
  }, [config]);

  const handleConfigChange = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleConfigChange('logoUrl', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = (extension = "png") => {
    if (qrCode.current) {
      qrCode.current.download({
        name: "credential-qr",
        extension,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Simple QR Code with Logo</h1>
          <p className="text-gray-600">Create clean, professional QR codes with custom logos</p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Configuration Form */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-2xl shadow-xl p-6 h-fit">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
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
                      {SIMPLE_UI_LABELS.DATA_URL}
                    </label>
                    <textarea
                      value={config.data}
                      onChange={(e) => handleConfigChange("data", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
                      rows="3"
                      placeholder="Enter URL or text data"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {SIMPLE_UI_LABELS.WIDTH}
                      </label>
                      <input
                        type="number"
                        value={config.width}
                        onChange={(e) =>
                          handleConfigChange("width", parseInt(e.target.value))
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        min="200"
                        max="800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {SIMPLE_UI_LABELS.HEIGHT}
                      </label>
                      <input
                        type="number"
                        value={config.height}
                        onChange={(e) =>
                          handleConfigChange("height", parseInt(e.target.value))
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        min="200"
                        max="800"
                      />
                    </div>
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
                  <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                    <input
                      type="checkbox"
                      id="enableLogoSimple"
                      checked={config.enableLogo}
                      onChange={(e) => handleConfigChange("enableLogo", e.target.checked)}
                      className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                    />
                    <label
                      htmlFor="enableLogoSimple"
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
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Logo URL
                    </label>
                    <input
                      type="url"
                      value={config.logoUrl}
                      onChange={(e) => handleConfigChange("logoUrl", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter image URL"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Logo Margin: <span className="text-purple-600 font-semibold">{config.logoMargin}px</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={config.logoMargin}
                      onChange={(e) =>
                        handleConfigChange("logoMargin", parseInt(e.target.value))
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>
                    </>
                  )}
                </div>
              </div>

              {/* Colors & Gradient */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                  🎨 Colors & Gradient
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="useGradient"
                      checked={config.useGradient}
                      onChange={(e) => handleConfigChange("useGradient", e.target.checked)}
                      className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
                    />
                    <label htmlFor="useGradient" className="text-sm font-medium text-gray-700">
                      Use Gradient for Dots
                    </label>
                  </div>

                  {config.useGradient ? (
                    <div className="space-y-4 p-4 bg-purple-50 rounded-lg">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Gradient Color 1
                          </label>
                          <div className="flex gap-3 items-center">
                            <input
                              type="color"
                              value={config.gradientColor1}
                              onChange={(e) =>
                                handleConfigChange("gradientColor1", e.target.value)
                              }
                              className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                            />
                            <input
                              type="text"
                              value={config.gradientColor1}
                              onChange={(e) =>
                                handleConfigChange("gradientColor1", e.target.value)
                              }
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Gradient Color 2
                          </label>
                          <div className="flex gap-3 items-center">
                            <input
                              type="color"
                              value={config.gradientColor2}
                              onChange={(e) =>
                                handleConfigChange("gradientColor2", e.target.value)
                              }
                              className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                            />
                            <input
                              type="text"
                              value={config.gradientColor2}
                              onChange={(e) =>
                                handleConfigChange("gradientColor2", e.target.value)
                              }
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Gradient Type
                          </label>
                          <select
                            value={config.gradientType}
                            onChange={(e) => handleConfigChange("gradientType", e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
                          >
                            <option value="linear">Linear</option>
                            <option value="radial">Radial</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Rotation: <span className="text-purple-600 font-semibold">{config.gradientRotation}°</span>
                          </label>
                          <input
                            type="range"
                            min="0"
                            max="360"
                            value={config.gradientRotation}
                            onChange={(e) =>
                              handleConfigChange("gradientRotation", parseInt(e.target.value))
                            }
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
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
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                    </div>
                  )}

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
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Style Settings */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                  ✨ Style Settings
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dot Type
                    </label>
                    <select
                      value={config.dotType}
                      onChange={(e) => handleConfigChange("dotType", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
                    >
                      <option value="square">Square</option>
                      <option value="dots">Dots</option>
                      <option value="rounded">Rounded</option>
                      <option value="extra-rounded">Extra Rounded</option>
                      <option value="classy">Classy</option>
                      <option value="classy-rounded">Classy Rounded</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Corner Square Type
                      </label>
                      <select
                        value={config.cornerSquareType}
                        onChange={(e) => handleConfigChange("cornerSquareType", e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
                      >
                        <option value="square">Square</option>
                        <option value="dot">Dot</option>
                        <option value="extra-rounded">Extra Rounded</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Corner Square Color
                      </label>
                      <input
                        type="color"
                        value={config.cornerSquareColor}
                        onChange={(e) =>
                          handleConfigChange("cornerSquareColor", e.target.value)
                        }
                        className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Corner Dot Color
                    </label>
                    <input
                      type="color"
                      value={config.cornerDotColor}
                      onChange={(e) =>
                        handleConfigChange("cornerDotColor", e.target.value)
                      }
                      className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code Preview and Download */}
          <div className="lg:w-1/2">
            <div className="sticky top-6 bg-white rounded-2xl shadow-xl p-6 h-fit">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Preview
              </h2>
              
              <div className="text-center">
                <div className="inline-block p-6 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 mb-6">
                  <div ref={qrRef} className="inline-block" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => handleDownload("svg")}
                      className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download SVG
                    </button>
                    
                    <button
                      onClick={() => handleDownload("png")}
                      className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold rounded-lg hover:from-pink-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Download PNG
                    </button>
                  </div>
                  
                  <button
                    onClick={() => handleDownload("jpeg")}
                    className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-200 shadow-lg w-full sm:w-auto mx-auto"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m0 0V1a1 1 0 011-1h2a1 1 0 011 1v18a1 1 0 01-1 1H4a1 1 0 01-1-1V1a1 1 0 011-1h2a1 1 0 011 1v3z" />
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
};

export default QRCodeWithLogo;
