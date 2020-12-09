<template>
<div class="custom-demo">
  <i-button loading type="primary">Loading Button</i-button>
</div>
</template>

<script>
import Button from 'ispa-element/button';

export default {
  name: 'ButtonLoading',
  props: {
    
  },
  data() {
    return {
      
    };
  },
  components: {'i-button': Button},
};
</script>