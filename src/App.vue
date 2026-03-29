<script lang="ts">
import { create, props } from "@stylexjs/stylex";
const styles = create({
  redText: {
    color: "red",
  },
});

export default {
  data() {
    return { styles, props };
  },
};
</script>

<template>
  <p :class="props(styles.redText).className">This text should be red</p>
</template>

<style>
.dummy-class-for-creating-css-entry {
}
</style>
