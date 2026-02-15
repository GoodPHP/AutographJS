import * as vue from 'vue';
import { B as BrushType } from './types-BF6Iky__.js';
export { P as Point, S as SignaturePadInstance, a as SignaturePadOptions, e as StrokeData } from './types-BF6Iky__.js';

declare const SignaturePad: vue.DefineComponent<vue.ExtractPropTypes<{
    width: {
        type: NumberConstructor;
        default: number;
    };
    height: {
        type: NumberConstructor;
        default: number;
    };
    strokeColor: {
        type: StringConstructor;
        default: string;
    };
    strokeWidth: {
        type: NumberConstructor;
        default: number;
    };
    backgroundColor: {
        type: StringConstructor;
        default: string;
    };
    brushType: {
        type: () => BrushType;
        default: string;
    };
    pressure: {
        type: BooleanConstructor;
        default: boolean;
    };
    readOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, ("change" | "end")[], "change" | "end", vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    width: {
        type: NumberConstructor;
        default: number;
    };
    height: {
        type: NumberConstructor;
        default: number;
    };
    strokeColor: {
        type: StringConstructor;
        default: string;
    };
    strokeWidth: {
        type: NumberConstructor;
        default: number;
    };
    backgroundColor: {
        type: StringConstructor;
        default: string;
    };
    brushType: {
        type: () => BrushType;
        default: string;
    };
    pressure: {
        type: BooleanConstructor;
        default: boolean;
    };
    readOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{
    onChange?: ((...args: any[]) => any) | undefined;
    onEnd?: ((...args: any[]) => any) | undefined;
}>, {
    className: string;
    width: number;
    height: number;
    strokeColor: string;
    strokeWidth: number;
    backgroundColor: string;
    brushType: BrushType;
    pressure: boolean;
    readOnly: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;

export { BrushType, SignaturePad, SignaturePad as VueSignaturePad };
