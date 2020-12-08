<template>>
<p class="demo">
  <i-button>Default</i-button>
  <i-button type="primary">Primary</i-button>
  <i-button type="success">Success</i-button>
  <i-button type="secondary">Secondary</i-button>
  <i-button type="warning">Warning</i-button>
  <i-button type="danger">Danger</i-button>
  <i-button type="info">Info</i-button>
</p>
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