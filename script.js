/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/script.js"
/*!***********************!*\
  !*** ./src/script.js ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n\n\nconst div = document.querySelector(\"div\");\nconst form = document.querySelector(\"form\");\n\nfunction processVisual(status) {\n  div.innerHTML = \"\";\n\n  const h2 = document.createElement(\"h2\");\n  const temp = document.createElement(\"p\");\n  const conditions = document.createElement(\"p\");\n\n  const tempMetric = document.createElement(\"button\");\n  tempMetric.textContent = \"°C\";\n  tempMetric.classList.add(\"temp-metric\");\n  let isCelcius = true;\n  tempMetric.addEventListener(\"click\", () => {\n    isCelcius = !isCelcius;\n    if (isCelcius) {\n      temp.firstChild.textContent = `Temperature: ${status.currentConditions.temp}`;\n      tempMetric.textContent = \"°C\";\n    } else {\n      temp.firstChild.textContent = `Temperature: ${(status.currentConditions.temp * 9) / 5 + 32}`;\n      tempMetric.textContent = \"°F\";\n    }\n  });\n\n  h2.textContent = `Location: ${status.resolvedAddress}`;\n  temp.textContent = `Temperature: ${status.currentConditions.temp}`;\n  conditions.textContent = `Condition: ${status.currentConditions.conditions}`;\n\n  temp.appendChild(tempMetric);\n\n  div.appendChild(h2);\n  div.appendChild(temp);\n  div.appendChild(conditions);\n}\n\nfunction findWeather(location) {\n  fetch(\n    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric`,\n  )\n    .then((messages) => {\n      return messages.json();\n    })\n    .then((messages) => {\n      console.log(messages);\n      processVisual(messages);\n    })\n    .catch((error) => {\n      console.log(error);\n    });\n}\n\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const inp = document.querySelector(\"input\");\n  let location = inp.value;\n  inp.value = \"\";\n  findWeather(location);\n});\n\n\n//# sourceURL=webpack:///./src/script.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/script.js"](0,__webpack_exports__,__webpack_require__);
/******/ 	
/******/ })()
;