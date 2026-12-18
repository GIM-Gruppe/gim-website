<template>
  <!-- Nuxt rendert jede Route im gemeinsamen Header-/Footer-Layout. -->
  <NuxtLayout>
    <NuxtPage />
    <!-- Einmaliger LinkedIn-Fallback für Browser ohne JavaScript. -->
    <noscript>
      <img height="1" width="1" style="display:none" alt="" src="https://px.ads.linkedin.com/collect/?pid=7175042&fmt=gif" />
    </noscript>
  </NuxtLayout>
</template>
