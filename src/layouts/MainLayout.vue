<template>
    <q-layout view="lHh Lpr lFf">
        <q-header elevated>
            <q-toolbar>
                <q-btn
                    flat
                    dense
                    round
                    icon="menu"
                    aria-label="Menu"
                    @click="toggleLeftDrawer"
                />

                <q-toolbar-title>
                    <img
                        class="header_logo"
                        src="/assets/images/homeland_logo.png"
                        style="height: 40px"
                        alt=""
                    />
                </q-toolbar-title>

                <div>
                    <router-link class="header_login_link" :to="{ name: 'AuthLogin' }">
                        Login
                    </router-link>
                </div>
            </q-toolbar>
        </q-header>

        <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
            <ul>
                <li>
                    <router-link :to="{ name: 'Home' }">
                        <q-icon name="home"></q-icon> Home
                    </router-link>
                </li>
            </ul>
        </q-drawer>

        <q-page-container>
            <router-view />
        </q-page-container>
    </q-layout>
</template>

<script>
import { defineComponent } from "vue";
export default defineComponent({
    name: "MainLayout",
    components: {},
    data() {
        return {
            leftDrawerOpen: false,
        };
    },
    methods: {
        toggleLeftDrawer() {
            this.leftDrawerOpen = !this.leftDrawerOpen;
        },
    },
});
</script>
