(function (d, w, c) {
    setTimeout(function () {
        window.ChatraSetup = {
            colors: {
                buttonText: '#ffffff', /* chat button text color */
                buttonBg: '#2eb5d7'    /* chat button background color */
            }
        };

        w.ChatraID = 'Eou4g4ZTJgfpZfuTc';
        var s = d.createElement('script');
        w[c] = w[c] || function () {
            (w[c].q = w[c].q || []).push(arguments);
        };
        s.async = true;
        s.src = 'https://call.chatra.io/chatra.js';
        if (d.head) d.head.appendChild(s);
    }, 3000);
})(document, window, 'Chatra');