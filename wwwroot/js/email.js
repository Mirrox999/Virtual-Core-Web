(() => {
    "use strict";

    // Función para definir propiedades en un objeto
    const __webpack_exports_d = (t, r) => {
        for (let i in r)
            if (__webpack_exports_o(r, i) && !__webpack_exports_o(t, i))
                Object.defineProperty(t, i, {
                    enumerable: !0,
                    get: r[i]
                });
    };

    // Función para verificar si una propiedad existe en un objeto
    const __webpack_exports_o = (t, r) => Object.prototype.hasOwnProperty.call(t, r);

    // Objeto para definir y exportar las funciones de emailjs
    const __WEBPACK_IMPORTED_MODULE_0__ = {};

    // Función para inicializar emailjs con el ID de usuario y la URL de origen
    const init = (userID, origin = "https://api.emailjs.com") => {
        __WEBPACK_IMPORTED_MODULE_0__._userID = userID;
        __WEBPACK_IMPORTED_MODULE_0__._origin = origin;
    };

    // Función para validar los parámetros requeridos
    const validateParams = (publicKey, serviceID, templateID) => {
        if (!publicKey) throw "The public key is required. Visit https://dashboard.emailjs.com/admin/account";
        if (!serviceID) throw "The service ID is required. Visit https://dashboard.emailjs.com/admin";
        if (!templateID) throw "The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";
        return true;
    };

    // Clase para representar un error de solicitud HTTP
    class XHRError {
        constructor(response) {
            this.status = response ? response.status : 0;
            this.text = response ? response.responseText : "Network Error";
        }
    }

    // Función para realizar una solicitud HTTP POST
    const sendRequest = (url, data, headers = {}) => {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.addEventListener("load", (event) => {
                const { target } = event;
                const response = new XHRError(target);
                if (response.status === 200 || response.text === "OK") {
                    resolve(response);
                } else {
                    reject(response);
                }
            });
            xhr.addEventListener("error", (event) => {
                const { target } = event;
                reject(new XHRError(target));
            });
            xhr.open("POST", url, true);
            Object.keys(headers).forEach((key) => {
                xhr.setRequestHeader(key, headers[key]);
            });
            xhr.send(data);
        });
    };

    // Función para enviar un correo electrónico
    const sendEmail = (serviceID, templateID, templateParams, userID = null) => {
        const apiKey = userID || __WEBPACK_IMPORTED_MODULE_0__._userID;
        validateParams(apiKey, serviceID, templateID);
        const requestData = {
            lib_version: "3.12.1",
            user_id: apiKey,
            service_id: serviceID,
            template_id: templateID,
            template_params: templateParams
        };
        return sendRequest(__WEBPACK_IMPORTED_MODULE_0__._origin + "/api/v1.0/email/send", JSON.stringify(requestData), { "Content-type": "application/json" });
    };

    // Función para enviar un formulario de correo electrónico
    const sendForm = (serviceID, templateID, formSelector, userID = null) => {
        const apiKey = userID || __WEBPACK_IMPORTED_MODULE_0__._userID;
        validateParams(apiKey, serviceID, templateID);
        const formElement = (selector => {
            let element;
            if (typeof selector === "string") {
                element = document.querySelector(selector);
            } else {
                element = selector;
            }
            if (!element || element.nodeName !== "FORM") {
                throw "The 3rd parameter is expected to be the HTML form element or the style selector of form";
            }
            return element;
        })(formSelector);
        const formData = new FormData(formElement);
        formData.append("lib_version", "3.12.1");
        formData.append("service_id", serviceID);
        formData.append("template_id", templateID);
        formData.append("user_id", apiKey);
        return sendRequest(__WEBPACK_IMPORTED_MODULE_0__._origin + "/api/v1.0/email/send-form", formData);
    };

    // Exportación de las funciones y métodos de emailjs
    __webpack_exports_d(__WEBPACK_IMPORTED_MODULE_0__, {
        default: () => emailjs,
        init: () => init,
        send: () => sendEmail,
        sendForm: () => sendForm
    });

    // Asignación global para permitir el acceso externo a emailjs
    self.emailjs = __WEBPACK_IMPORTED_MODULE_0__;
})();
