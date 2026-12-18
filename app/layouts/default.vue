<template>
  <div>
    <a href="#main" class="skip-link">Skip to content</a>
    <DefaultHeader />
    <main id="main" tabindex="-1">
      <slot />
    </main>
    <DefaultFooter />
  </div>
</template>

<script lang="ts">
import DefaultHeader from "../components/Layout/DefaultHeader.vue";
import DefaultFooter from "../components/Layout/DefaultFooter.vue";

export default {
  components: {
    DefaultHeader,
    DefaultFooter,
  },
};
</script>
