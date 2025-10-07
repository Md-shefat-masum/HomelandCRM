import IndexPage from 'pages/IndexPage.vue';
import AuthLogin from 'pages/auth/AuthLogin.vue';
const routes = [
    {
        path: '/',
        component: () => import('layouts/MainLayout.vue'),
        children: [
            {
                path: '',
                name: "Home",
                component: IndexPage,
            },
            {
                path: 'login',
                name: "AuthLogin",
                component: AuthLogin,
            }
        ],
    },

    // Always leave this as last one,
    // but you can also remove it
    {
        path: '/:catchAll(.*)*',
        component: () => import('pages/ErrorNotFound.vue'),
    },
]

export default routes
