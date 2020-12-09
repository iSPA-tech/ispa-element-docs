<template>
<div class="custom-demo">
  <i-button disabled>Default</i-button>
  <i-button disabled type="secondary">Secondary</i-button>
  <i-button disabled type="primary">Primary</i-button>
  <i-button disabled type="success">Success</i-button>
  <i-button disabled type="info">Info</i-button>
  <i-button disabled type="warning">Warning</i-button>
  <i-button disabled type="danger">Danger</i-button>
</div>
</template>

<script>
import Button from 'ispa-element/button';

export default {
  name: 'ButtonDisabled',
  props: {
    
  },
  components: {'i-button': Button},
  data() {
    return {
      
    };
  },
};
</script>