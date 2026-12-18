<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'

const SITE = 'https://brockefni.com'

// GitHub Pages serves each page from a folder, so its real URL ends in a slash
const route = useRoute()
const pageUrl = computed(() => `${SITE}${route.path.replace(/\/*$/, '/')}`)

const isDark = useState('isDark', () => false)

onMounted(() => {
  const stored = localStorage.getItem('darkmode')
  if (stored === 'active') {
    isDark.value = true
  } else if (stored === 'inactive') {
    isDark.value = false
  } else {
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
})

useHead({
  htmlAttrs: {
    lang: 'en',
    class: computed(() => (isDark.value ? 'darkmode' : '')),
  },
  title: 'Seth Brock - Creative Development & Design',
  meta: [
    {
      name: 'description',
      content:
        "Seth Brock offers freelance web development, design, and consulting services. Explore digital tools, innovative projects, and Seth's portfolio of past work.",
    },
    {
      name: 'author',
      content: 'Seth Brock',
    },
    {
      property: 'og:title',
      content: 'Brockefni Portfolio - Digital Projects and Tools',
    },
    {
      property: 'og:description',
      content:
        "Explore Seth Brock's portfolio and discover professional web development, design, and consulting services, including digital tools and desktop projects.",
    },
    {
      property: 'og:image',
      content: 'https://brockefni.com/og_image.png',
    },
    {
      property: 'og:url',
      content: pageUrl,
    },
    {
      property: 'og:type',
      content: 'website',
    },
  ],
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      href: '/og_image.png',
    },
    {
      rel: 'canonical',
      href: pageUrl,
    },
  ],
  script: [
    {
      innerHTML: `
        (function() {
          var stored = localStorage.getItem('darkmode');
          var isDark = stored === 'active' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches);
          if (isDark) {
            document.documentElement.classList.add('darkmode');
          }
        })();
      `,
      type: 'text/javascript',
    },
    {
      // Google Analytics, on the live site only: not in dev or a local build
      innerHTML: `
        if (/^(www\\.)?brockefni\\.com$/.test(location.hostname)) {
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-ZKM1D60PQ6');
          var ga = document.createElement('script');
          ga.async = true;
          ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-ZKM1D60PQ6';
          document.head.appendChild(ga);
        }
      `,
      type: 'text/javascript',
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Brockefni Portfolio',
        url: 'https://brockefni.com',
        description:
          "Seth Brock offers freelance web development, design, and consulting services. Explore digital tools, innovative projects, and Seth's portfolio of past work.",
        author: {
          '@type': 'Person',
          name: 'Seth Brock',
          url: 'https://brockefni.com',
        },
      }),
    },
  ],
})
</script>

<style>
:root {
  --primary-color: #d87628;
  --primary-variant: #bf6922;
  --primary-darker-variant: #ad5e1d;
  --primary-lighter-variant: #f2a05e;
  /* the brand orange darkened for small text (--primary-text) and for
     backgrounds behind white text (--primary-fill), to pass WCAG AA */
  --primary-text: #a75b1e;
  --primary-fill: #b26120;
  --secondary-color: #2c3e50;
  --secondary-variant: #23303e;
  --secondary-lighter-variant: #294563;
  --secondary-darker-variant: #1a334c;
  --background-color: #f4f4f4;
  --background-variant: white;
  --background-lighter-variant: #f2f2f2;
  --background-darker-variant: #dcdcdc;
  --outline-color: #e5e7eb;
  --text-color: #2c3e50;
  --text-color-muted: #666;
  --secondary-text-color: #686e7c;
  --shadow: rgba(0, 0, 0, 0.1);
  --heavy-shadow: rgba(0, 0, 0, 0.12);
  --link-text: #575bf0;
  --link-text-hover: #4f46e5;
}

body, html {
  margin: 0;
  padding: 0;
  border: none !important;
  outline: none !important;
}

.darkmode {
  --background-color: var(--secondary-color);
  --background-variant: var(--secondary-variant);
  --background-lighter-variant: var(--secondary-lighter-variant);
  --background-darker-variant: var(--secondary-darker-variant);
  --outline-color: #56626f;
  --text-color: white;
  --text-color-muted: rgb(215, 215, 215);
  --secondary-text-color: #e2e2e2;
  --primary-text: #f2a05e;
  --shadow: rgba(169, 175, 227, 0.427);
  --heavy-shadow: rgba(169, 175, 227, 0.45);
  --link-text: #b0b2ff;
  --link-text-hover: #a09bff;
}

/* hidden until a keyboard user tabs to it */
.skip-link {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  z-index: 3000;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  background: var(--text-color);
  color: var(--background-color);
  font-weight: 600;
  text-decoration: none;
  transform: translateY(-200%);
}
.skip-link:focus {
  transform: none;
}
#main:focus {
  outline: none;
}

/* read out by screen readers, but not shown */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

#__nuxt {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  background-color: var(--background-color);
  color: var(--text-color);
  min-height: 100vh;
  border: none !important;
  outline: none !important;
}
</style>
