import { defineComponent, h, onMounted, onBeforeUnmount, ref, watch } from "vue";
import { SignaturePad as CoreSignaturePad } from "./core";
import type { BrushType, SignaturePadOptions } from "./types";

export type { SignaturePadOptions, SignaturePadInstance, BrushType } from "./types";

export const SignaturePad = defineComponent({
  name: "AutographSignaturePad",
  props: {
    width: { type: Number, default: 600 },
    height: { type: Number, default: 200 },
    strokeColor: { type: String, default: "#1a1a2e" },
    strokeWidth: { type: Number, default: 2.5 },
    backgroundColor: { type: String, default: "#ffffff" },
    brushType: { type: String as () => BrushType, default: "pen" },
    pressure: { type: Boolean, default: true },
    readOnly: { type: Boolean, default: false },
    className: { type: String, default: "" },
  },
  emits: ["change", "end"],
  setup(props, { emit, expose }) {
    const canvasRef = ref<HTMLCanvasElement | null>(null);
    const padRef = ref<CoreSignaturePad | null>(null);
    let removePointerListeners: (() => void) | null = null;

    const buildOptions = (): SignaturePadOptions => ({
      width: props.width,
      height: props.height,
      strokeColor: props.strokeColor,
      strokeWidth: props.strokeWidth,
      backgroundColor: props.backgroundColor,
      brushType: props.brushType,
      pressure: props.pressure,
      readOnly: props.readOnly,
    });

    const mountPad = () => {
      if (!canvasRef.value) return;
      removePointerListeners?.();
      removePointerListeners = null;
      if (padRef.value) {
        padRef.value.destroy();
      }
      padRef.value = new CoreSignaturePad(canvasRef.value, buildOptions());

      const onUp = () => {
        if (!padRef.value) return;
        emit("change", padRef.value.toPNG());
        emit("end");
      };

      canvasRef.value.addEventListener("pointerup", onUp);
      canvasRef.value.addEventListener("pointerleave", onUp);
      removePointerListeners = () => {
        canvasRef.value?.removeEventListener("pointerup", onUp);
        canvasRef.value?.removeEventListener("pointerleave", onUp);
      };
    };

    onMounted(() => {
      mountPad();
    });

    watch(
      () => [
        props.width,
        props.height,
        props.strokeColor,
        props.strokeWidth,
        props.backgroundColor,
        props.brushType,
        props.pressure,
        props.readOnly,
      ],
      () => {
        mountPad();
      }
    );

    onBeforeUnmount(() => {
      removePointerListeners?.();
      padRef.value?.destroy();
      padRef.value = null;
    });

    expose({
      clear: () => padRef.value?.clear(),
      undo: () => padRef.value?.undo(),
      redo: () => padRef.value?.redo(),
      toBase64: (type?: string) => padRef.value?.toBase64(type) ?? "",
      toPNG: () => padRef.value?.toPNG() ?? "",
      toJPEG: () => padRef.value?.toJPEG() ?? "",
      toSVG: () => padRef.value?.toSVG() ?? "",
      isEmpty: () => padRef.value?.isEmpty() ?? true,
      getStrokeCount: () => padRef.value?.getStrokeCount() ?? 0,
    });

    return () =>
      h("canvas", {
        ref: canvasRef,
        width: props.width,
        height: props.height,
        class: props.className,
        style: {
          width: "100%",
          maxWidth: `${props.width}px`,
          height: "auto",
          aspectRatio: `${props.width}/${props.height}`,
          touchAction: "none",
        },
      });
  },
});
