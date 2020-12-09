<template>
<div class="custom-demo">
  <i-button type="info" size="xl">Size xl</i-button>
  <i-button type="info" size="lg">Size lg</i-button>
  <i-button type="info">Size md</i-button>
  <i-button type="info" size="sm">Size sm</i-button>
  <i-button type="info" size="xs">Size xs</i-button>
  
</div>
</template>

<script>
import Button from 'ispa-element/button';

export default {
  name: 'ButtonSizes',
  props: {
    
  },
  components: {'i-button': Button},
  data() {
    return {
      
    };
  },
};
</script>