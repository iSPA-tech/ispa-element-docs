<template>
<div class="custom-demo">
  <i-button>Default</i-button>
  <i-button type="secondary">Secondary</i-button>
  <i-button type="primary">Primary</i-button>
  <i-button type="success">Success</i-button>
  <i-button type="info">Info</i-button>
  <i-button type="warning">Warning</i-button>
  <i-button type="danger">Danger</i-button>

  <div class="w-full mb-4"></div>
  <i-button>Default</i-button>
  <i-button type="secondary" plain>Secondary</i-button>
  <i-button type="primary" plain>Primary</i-button>
  <i-button type="success" plain>Success</i-button>
  <i-button type="info" plain>Info</i-button>
  <i-button type="warning" plain>Warning</i-button>
  <i-button type="danger" plain>Danger</i-button>

  <div class="w-full mb-4"></div>
  <i-button round>Default</i-button>
  <i-button type="secondary" round>Secondary</i-button>
  <i-button type="primary" round>Primary</i-button>
  <i-button type="success" round>Success</i-button>
  <i-button type="info" round>Info</i-button>
  <i-button type="warning" round>Warning</i-button>
  <i-button type="danger" round>Danger</i-button>

</div>
</template>

<script>
import Button from 'ispa-element/button';

export default {
  name: 'ButtonBasic',
  props: {
    
  },
  components: {'i-button': Button},
  data() {
    return {
      
    };
  },
};
</script>