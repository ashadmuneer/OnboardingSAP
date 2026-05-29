sap.ui.define([], function () {
    "use strict";

    return {

        signup: function (user) {
            let users = JSON.parse(localStorage.getItem("users")) || [];
            users.push(user);
            localStorage.setItem("users", JSON.stringify(users));
        },

        login: function (email, password) {
            let users = JSON.parse(localStorage.getItem("users")) || [];

            return users.find(function (u) {
                return u.email === email && u.password === password;
            });
        }

    };
});
