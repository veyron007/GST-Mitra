<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  src: {
    type: String,
    default: ''
  },
  alt: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue']);
</script>

<template>
  <el-dialog
    :model-value="modelValue"
    width="min(920px, 94vw)"
    class="lightbox"
    :show-close="true"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <img v-if="src" :src="src" :alt="alt" />
  </el-dialog>
</template>

<style scoped>
.lightbox img {
  display: block;
  width: 100%;
  max-height: 78vh;
  object-fit: contain;
  border-radius: 8px;
}
</style>
