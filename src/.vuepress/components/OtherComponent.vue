<template>
<p class="demo">
  <i-button type="danger">Danger</i-button>
  <i-button type="success">Success</i-button>
</p>
</template>

<script>
import Button from 'ispa-element/button';

export default {
  name: 'OtherComponent',
  props: {
    
  },
  components: {'i-button': Button},
  data() {
    return {
      
    };
  },
};
</script>