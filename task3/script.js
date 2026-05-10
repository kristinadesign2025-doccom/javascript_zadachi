let app = Vue.createApp({
    data() {
        return {
            kmh: "",
            ms: ""
        };
    },
    methods: {
        fromKmh() {
            if (this.kmh === "") {
                this.ms = "";
            } else {
                this.ms = (this.kmh / 3.6).toFixed(2);
            }
        },
        fromMs() {
            if (this.ms === "") {
                this.kmh = "";
            } else {
                this.kmh = (this.ms * 3.6).toFixed(2);
            }
        }
    }
});

app.mount("#app");
