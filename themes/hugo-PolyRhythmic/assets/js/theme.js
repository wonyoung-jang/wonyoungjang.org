document.addEventListener("DOMContentLoaded", function () {
  var root = document.documentElement;
  var contrastSelectorRegular = document.getElementById("contrast-selector-regular");
  var contrastSelectorMedium = document.getElementById("contrast-selector-medium");
  var contrastSelectorHigh = document.getElementById("contrast-selector-high");
  var widthSelector60 = document.getElementById("width-selector-60");
  var widthSelector120 = document.getElementById("width-selector-120");
  var widthSelectorMax = document.getElementById("width-selector-max");
  var dimImageSelector = document.getElementById("dim-image-selector");
  var tertiarySelectorCool = document.getElementById("tertiary-selector-cool");
  var tertiarySelectorWarm = document.getElementById("tertiary-selector-warm");
  var hueSelector = document.getElementById("hue-selector");
  var chromaSelector = document.getElementById("chroma-selector");
  var shapeSelector = document.getElementById("shape-selector");
  var typographySelector = document.getElementById("typography-selector");
  var fontSizeSelector = document.getElementById("font-size-selector");
  var lineHeightSelector = document.getElementById("line-height-selector");
  var themeSelector = document.getElementById("theme-toggle");

  // Load saved values from localStorage
  var savedContrast = localStorage.getItem("contrast");
  var savedWidth = localStorage.getItem("max-char-width");
  var savedMargin = localStorage.getItem("post-content-margin");
  var savedDimImages = localStorage.getItem("dim-images");
  var savedTemperature = localStorage.getItem("tertiary-temperature");
  var savedHue = localStorage.getItem("theme-hue");
  var savedChroma = localStorage.getItem("theme-chroma");
  var savedShape = localStorage.getItem("theme-shape");
  var savedBrandFont = localStorage.getItem("typography-brand-font");
  var savedPlainFont = localStorage.getItem("typography-plain-font");
  var savedCodeFont = localStorage.getItem("typography-code-font");
  var savedFontSize = localStorage.getItem("typography-font-size");
  var savedLineHeight = localStorage.getItem("typography-line-height");
  var savedTheme = localStorage.getItem("pref-theme");

  // Set default values if no saved values
  if (savedTheme !== null) {
    if (savedTheme === "light") {
      themeSelector.checked = true;
      localStorage.setItem("pref-theme", "light");
    } else if (savedTheme === "dark") {
      themeSelector.checked = false;
      localStorage.setItem("pref-theme", "dark");
    } else {
      themeSelector.checked = false;
      localStorage.setItem("pref-theme", "dark");
    }
  }

  if (savedContrast !== null) {
    if (savedContrast === "medium") {
      contrastSelectorMedium.checked = true;
    } else if (savedContrast === "high") {
      contrastSelectorHigh.checked = true;
    } else {
      contrastSelectorRegular.checked = true;
    }
  } else {
    contrastSelectorRegular.checked = true;
    localStorage.setItem("contrast", "regular");
  }

  if (savedWidth !== null) {
    if (savedWidth === "60") {
      widthSelector60.checked = true;
    } else if (savedWidth === "120") {
      widthSelector120.checked = true;
    } else if (savedWidth === "max") {
      widthSelectorMax.checked = true;
    }
  } else {
    widthSelectorMax.checked = true;
  }

  if (savedDimImages !== null) {
    dimImageSelector.checked = true;
  } else {
    dimImageSelector.checked = false;
    localStorage.setItem("dim-images", "0.8");
  }

  if (savedTemperature !== null) {
    if (savedTemperature === "cool") {
      tertiarySelectorCool.checked = true;
    } else if (savedTemperature === "warm") {
      tertiarySelectorWarm.checked = true;
    }
  } else {
    tertiarySelectorCool.checked = true;
    localStorage.setItem("tertiary-temperature", "cool");
  }

  if (savedHue !== null) {
    hueSelector.value = savedHue;
  } else {
    hueSelector.value = 268;
    localStorage.setItem("theme-hue", 268);
  }

  if (savedChroma !== null) {
    chromaSelector.value = savedChroma;
  } else {
    chromaSelector.value = 44;
    localStorage.setItem("theme-chroma", 44);
  }

  if (savedShape !== null) {
    shapeSelector.value = savedShape;
  } else {
    shapeSelector.value = 4;
    localStorage.setItem("theme-shape", 4);
  }

  if (savedBrandFont !== null) {
    document.querySelector('input[name="brand-font"][value="' + savedBrandFont + '"]').checked = true;
  } else {
    document.querySelector('input[name="brand-font"][value="Raleway"]').checked = true;
    localStorage.setItem("typography-brand-font", "Raleway");
  }

  if (savedPlainFont !== null) {
    document.querySelector('input[name="plain-font"][value="' + savedPlainFont + '"]').checked = true;
  } else {
    document.querySelector('input[name="plain-font"][value="Rubik"]').checked = true;
    localStorage.setItem("typography-plain-font", "Rubik");
  }

  if (savedCodeFont !== null) {
    document.querySelector('input[name="code-font"][value="' + savedCodeFont + '"]').checked = true;
  } else {
    document.querySelector('input[name="code-font"][value="SomeType Mono"]').checked = true;
    localStorage.setItem("typography-code-font", "SomeType Mono");
  }

  if (savedFontSize !== null) {
    fontSizeSelector.value = savedFontSize;
  } else {
    fontSizeSelector.value = 16;
    localStorage.setItem("typography-font-size", 16);
  }

  if (savedLineHeight !== null) {
    lineHeightSelector.value = savedLineHeight;
  } else {
    lineHeightSelector.value = 1.5;
    localStorage.setItem("typography-line-height", 1.5);
  }

  function updateTheme() {
    var theme = themeSelector.checked ? "light" : "dark";
    localStorage.setItem("pref-theme", theme);
  }

  function updateContrast() {
    var contrast = document.querySelector('input[name="contrast"]:checked').value;
    localStorage.setItem("contrast", contrast);
  }

  function updateWidth() {
    var width = document.querySelector('input[name="width"]:checked').value;

    if (width === "60") {
      localStorage.setItem("post-content-margin", "0 auto");
    } else if (width === "120") {
      localStorage.setItem("post-content-margin", "0 auto");
    } else if (width === "max") {
      localStorage.setItem("post-content-margin", "0");
    }

    localStorage.setItem("max-char-width", width);
  }

  function updateDimImages() {
    var dimImages = dimImageSelector.checked ? "0.8" : "1";
    localStorage.setItem("dim-images", dimImages);
  }

  function updateTemperature() {
    var temperature = document.querySelector('input[name="temperature"]:checked').value;
    localStorage.setItem("tertiary-temperature", temperature);
  }

  function updateColor() {
    var hue = hueSelector.value;
    var chroma = chromaSelector.value;

    root.style.setProperty("--input-color-hue", hue + "deg");
    root.style.setProperty("--input-color-chroma", chroma + "%");

    localStorage.setItem("theme-hue", hue);
    localStorage.setItem("theme-chroma", chroma);
  }

  function updateShape() {
    var shape = shapeSelector.value;

    root.style.setProperty("--input-shape-corner", shape + "px");

    localStorage.setItem("theme-shape", shape);
  }

  function updateTypography() {
    var brandFont = document.querySelector('input[name="brand-font"]:checked').value;
    var plainFont = document.querySelector('input[name="plain-font"]:checked').value;
    var codeFont = document.querySelector('input[name="code-font"]:checked').value;
    var fontSize = fontSizeSelector.value;
    var lineHeight = lineHeightSelector.value;

    root.style.setProperty("--input-font-size", fontSize + "px");
    root.style.setProperty("--input-line-height", lineHeight + "rem");

    localStorage.setItem("typography-brand-font", brandFont);
    localStorage.setItem("typography-plain-font", plainFont);
    localStorage.setItem("typography-code-font", codeFont);
    localStorage.setItem("typography-font-size", fontSize);
    localStorage.setItem("typography-line-height", lineHeight);
  }

  // Apply saved or default values
  updateTheme();
  updateContrast();
  updateWidth();
  updateDimImages();
  updateTemperature();
  updateColor();
  updateShape();
  updateTypography();

  // Event listeners
  themeSelector.addEventListener("input", updateTheme);
  contrastSelectorRegular.addEventListener("change", updateContrast);
  contrastSelectorMedium.addEventListener("change", updateContrast);
  contrastSelectorHigh.addEventListener("change", updateContrast);
  widthSelector60.addEventListener("change", updateWidth);
  widthSelector120.addEventListener("change", updateWidth);
  widthSelectorMax.addEventListener("change", updateWidth);
  dimImageSelector.addEventListener("change", updateDimImages);
  tertiarySelectorCool.addEventListener("change", updateTemperature);
  tertiarySelectorWarm.addEventListener("change", updateTemperature);
  hueSelector.addEventListener("input", updateColor);
  chromaSelector.addEventListener("input", updateColor);
  shapeSelector.addEventListener("input", updateShape);
  fontSizeSelector.addEventListener("input", updateTypography);
  lineHeightSelector.addEventListener("input", updateTypography);
  typographySelector.addEventListener("change", updateTypography);
});

// Slider tooltips
const rangeInputHues = document.getElementById("hue-selector");
const tooltipHues = document.getElementById("hue-tooltip");
const rangeInputChromas = document.getElementById("chroma-selector");
const tooltipChromas = document.getElementById("chroma-tooltip");
const rangeInputShape = document.getElementById("shape-selector");
const tooltipShape = document.getElementById("shape-tooltip");
const rangeInputFontSize = document.getElementById("font-size-selector");
const tooltipFontSize = document.getElementById("font-size-tooltip");
const rangeInputLineHeight = document.getElementById("line-height-selector");
const tooltipLineHeight = document.getElementById("line-height-tooltip");

function updateTooltipHues(value) {
  tooltipHues.textContent = value;
  const thumbPosition = (value - rangeInputHues.min) / (rangeInputHues.max - rangeInputHues.min);
  const tooltipPositionHues = thumbPosition * (rangeInputHues.offsetWidth - 20) + 10;
  tooltipHues.style.left = `${tooltipPositionHues}px`;
  tooltipHues.style.opacity = "1";
}

function updateTooltipChromas(value) {
  tooltipChromas.textContent = value;
  const thumbPosition = (value - rangeInputChromas.min) / (rangeInputChromas.max - rangeInputChromas.min);
  const tooltipPositionChromas = thumbPosition * (rangeInputChromas.offsetWidth - 20) + 10;
  tooltipChromas.style.left = `${tooltipPositionChromas}px`;
  tooltipChromas.style.opacity = "1";
}

function updateTooltipShape(value) {
  tooltipShape.textContent = value;
  const thumbPositionShape = (value - rangeInputShape.min) / (rangeInputShape.max - rangeInputShape.min);
  const tooltipShapePosition = thumbPositionShape * (rangeInputShape.offsetWidth - 20) + 10;
  tooltipShape.style.left = `${tooltipShapePosition}px`;
  tooltipShape.style.opacity = "1";
}

function updateTooltipFontSize(value) {
  tooltipFontSize.textContent = value + "px";
  const thumbPositionFontSize = (value - rangeInputFontSize.min) / (rangeInputFontSize.max - rangeInputFontSize.min);
  const tooltipFontSizePosition = thumbPositionFontSize * (rangeInputFontSize.offsetWidth - 20) + 10;
  tooltipFontSize.style.left = `${tooltipFontSizePosition}px`;
  tooltipFontSize.style.opacity = "1";
}

function updateTooltipLineHeight(value) {
  tooltipLineHeight.textContent = value;
  const thumbPositionLineHeight = (value - rangeInputLineHeight.min) / (rangeInputLineHeight.max - rangeInputLineHeight.min);
  const tooltipLineHeightPosition = thumbPositionLineHeight * (rangeInputLineHeight.offsetWidth - 20) + 10;
  tooltipLineHeight.style.left = `${tooltipLineHeightPosition}px`;
  tooltipLineHeight.style.opacity = "1";
}

rangeInputHues.addEventListener("input", (e) => {
  updateTooltipHues(e.target.value);
});

rangeInputHues.addEventListener("mousedown", () => {
  updateTooltipHues(rangeInputHues.value);
});

rangeInputHues.addEventListener("mouseup", () => {
  tooltipHues.style.opacity = "0";
});

rangeInputHues.addEventListener("mouseleave", () => {
  tooltipHues.style.opacity = "0";
});

rangeInputChromas.addEventListener("input", (e) => {
  updateTooltipChromas(e.target.value);
});

rangeInputChromas.addEventListener("mousedown", () => {
  updateTooltipChromas(rangeInputChromas.value);
});

rangeInputChromas.addEventListener("mouseup", () => {
  tooltipChromas.style.opacity = "0";
});

rangeInputChromas.addEventListener("mouseleave", () => {
  tooltipChromas.style.opacity = "0";
});

rangeInputShape.addEventListener("input", (e) => {
  updateTooltipShape(e.target.value);
});

rangeInputShape.addEventListener("mousedown", () => {
  updateTooltipShape(rangeInputShape.value);
});

rangeInputShape.addEventListener("mouseup", () => {
  tooltipShape.style.opacity = "0";
});

rangeInputShape.addEventListener("mouseleave", () => {
  tooltipShape.style.opacity = "0";
});

rangeInputFontSize.addEventListener("input", (e) => {
  updateTooltipFontSize(e.target.value);
});

rangeInputFontSize.addEventListener("mousedown", () => {
  updateTooltipFontSize(rangeInputFontSize.value);
});

rangeInputFontSize.addEventListener("mouseup", () => {
  tooltipFontSize.style.opacity = "0";
});

rangeInputFontSize.addEventListener("mouseleave", () => {
  tooltipFontSize.style.opacity = "0";
});

rangeInputLineHeight.addEventListener("input", (e) => {
  updateTooltipLineHeight(e.target.value);
});

rangeInputLineHeight.addEventListener("mousedown", () => {
  updateTooltipLineHeight(rangeInputLineHeight.value);
});

rangeInputLineHeight.addEventListener("mouseup", () => {
  tooltipLineHeight.style.opacity = "0";
});

rangeInputLineHeight.addEventListener("mouseleave", () => {
  tooltipLineHeight.style.opacity = "0";
});
