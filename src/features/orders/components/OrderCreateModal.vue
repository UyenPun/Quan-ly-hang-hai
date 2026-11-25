<script setup>
import { ref } from 'vue'
import { AppModal, AppInput } from '@/components/ui'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'submit'])

const form = ref({
  customer: '',
  email: '',
  amount: '',
  note: ''
})

const errors = ref({
  customer: '',
  amount: ''
})

const validate = () => {
  let isValid = true
  errors.value = { customer: '', amount: '' }

  if (!form.value.customer.trim()) {
    errors.value.customer = 'Vui lòng nhập tên khách hàng'
    isValid = false
  }

  if (!form.value.amount || Number(form.value.amount) <= 0) {
    errors.value.amount = 'Vui lòng nhập số tiền hợp lệ (> 0)'
    isValid = false
  }

  return isValid
}

const handleConfirm = () => {
  if (!validate()) return

  emit('submit', { ...form.value })
  // Reset form
  form.value = { customer: '', email: '', amount: '', note: '' }
  emit('update:modelValue', false)
}
</script>

<template>
  <AppModal
    :model-value="modelValue"
    title="Thêm đơn đặt hàng mới"
    @update:model-value="$emit('update:modelValue', $event)"
    @confirm="handleConfirm"
  >
    <div class="modal-form-content">
      <AppInput
        v-model="form.customer"
        label="Tên khách hàng *"
        placeholder="Ví dụ: Nguyễn Văn An"
        :error="errors.customer"
      />

      <AppInput
        v-model="form.email"
        type="email"
        label="Địa chỉ Email"
        placeholder="an.nguyen@example.com"
      />

      <AppInput
        v-model="form.amount"
        type="number"
        label="Tổng tiền (VNĐ) *"
        placeholder="Ví dụ: 1250000"
        :error="errors.amount"
      />
    </div>
  </AppModal>
</template>

<style scoped>
.modal-form-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>

