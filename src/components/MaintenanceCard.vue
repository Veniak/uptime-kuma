<template>
    <div :key="maintenance.id" class="shadow-box alert mb-4 p-3 bg-maintenance mt-4 position-relative" role="alert">
        <h4 class="alert-heading">{{ maintenance.title }}</h4>
        <!-- eslint-disable-next-line vue/no-v-html-->
        <div class="content" v-html="maintenanceHTML()"></div>
        <MaintenanceTime :maintenance="maintenance" />
    </div>
</template>

<script>
import DOMPurify from "dompurify";
import { marked } from "marked";
import MaintenanceTime from "./MaintenanceTime.vue";

export default {
    components: {
        MaintenanceTime,
    },
    props: {
        maintenance: {
            type: Object,
            required: true,
        },
    },
    computed: {
        maintenanceHTML() {
            /**
             * Generate sanitized HTML from maintenance description
             * @param {string} description Text to sanitize
             * @returns {string} Sanitized HTML
             */
            return (description) => {
                if (description) {
                    return DOMPurify.sanitize(marked(description));
                } else {
                    return "";
                }
            };
        },
    },
};
</script>
