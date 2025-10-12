import { IFormProps } from "@/types/client/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldValues, useForm as useReactHookForm } from "react-hook-form";

const useForm = <T extends FieldValues>({
  validationSchema,
  defaultValues,
  isDisabled,
}: IFormProps<T>) => {
  const {
    register,
    watch,
    setValue,
    handleSubmit,
    control,
    reset,
    formState,
    clearErrors,
    getFieldState,
    setError,
    trigger,
    getValues,
    resetField,
    unregister,
    setFocus,
    subscribe,
  } = useReactHookForm<T>({
    disabled: isDisabled,
    mode: "onChange",
    reValidateMode: "onChange",
    ...(validationSchema && { resolver: zodResolver(validationSchema) }),
    defaultValues,
  });
  console.log(formState.errors);

  return {
    register,
    setValue,
    watch,
    handleSubmit,
    reset,
    formState,
    control,
    clearErrors,
    getFieldState,
    setError,
    trigger,
    getValues,
    resetField,
    unregister,
    setFocus,
    subscribe,
  };
};

export default useForm;
