/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/quicksight_theme
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsccQuicksightThemeConfig extends cdktn.TerraformMetaArguments {
  /**
  * Uniquely identifies the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/quicksight_theme#id DataAwsccQuicksightTheme#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}
export interface DataAwsccQuicksightThemeConfigurationDataColorPalette {
}

export function dataAwsccQuicksightThemeConfigurationDataColorPaletteToTerraform(struct?: DataAwsccQuicksightThemeConfigurationDataColorPalette): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationDataColorPaletteToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationDataColorPalette): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationDataColorPaletteOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationDataColorPalette | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationDataColorPalette | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // colors - computed: true, optional: false, required: false
  public get colors() {
    return this.getListAttribute('colors');
  }

  // empty_fill_color - computed: true, optional: false, required: false
  public get emptyFillColor() {
    return this.getStringAttribute('empty_fill_color');
  }

  // min_max_gradient - computed: true, optional: false, required: false
  public get minMaxGradient() {
    return this.getListAttribute('min_max_gradient');
  }
}
export interface DataAwsccQuicksightThemeConfigurationSheetBackground {
}

export function dataAwsccQuicksightThemeConfigurationSheetBackgroundToTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetBackground): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationSheetBackgroundToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetBackground): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationSheetBackgroundOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationSheetBackground | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationSheetBackground | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // color - computed: true, optional: false, required: false
  public get color() {
    return this.getStringAttribute('color');
  }

  // gradient - computed: true, optional: false, required: false
  public get gradient() {
    return this.getStringAttribute('gradient');
  }
}
export interface DataAwsccQuicksightThemeConfigurationSheetTileBorder {
}

export function dataAwsccQuicksightThemeConfigurationSheetTileBorderToTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTileBorder): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationSheetTileBorderToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTileBorder): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationSheetTileBorderOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationSheetTileBorder | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationSheetTileBorder | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // color - computed: true, optional: false, required: false
  public get color() {
    return this.getStringAttribute('color');
  }

  // show - computed: true, optional: false, required: false
  public get show() {
    return this.getBooleanAttribute('show');
  }

  // width - computed: true, optional: false, required: false
  public get width() {
    return this.getStringAttribute('width');
  }
}
export interface DataAwsccQuicksightThemeConfigurationSheetTile {
}

export function dataAwsccQuicksightThemeConfigurationSheetTileToTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTile): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationSheetTileToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTile): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationSheetTileOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationSheetTile | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationSheetTile | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // background_color - computed: true, optional: false, required: false
  public get backgroundColor() {
    return this.getStringAttribute('background_color');
  }

  // border - computed: true, optional: false, required: false
  private _border = new DataAwsccQuicksightThemeConfigurationSheetTileBorderOutputReference(this, "border");
  public get border() {
    return this._border;
  }

  // border_radius - computed: true, optional: false, required: false
  public get borderRadius() {
    return this.getStringAttribute('border_radius');
  }

  // padding - computed: true, optional: false, required: false
  public get padding() {
    return this.getStringAttribute('padding');
  }
}
export interface DataAwsccQuicksightThemeConfigurationSheetTileLayoutGutter {
}

export function dataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterToTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTileLayoutGutter): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTileLayoutGutter): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationSheetTileLayoutGutter | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationSheetTileLayoutGutter | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // show - computed: true, optional: false, required: false
  public get show() {
    return this.getBooleanAttribute('show');
  }
}
export interface DataAwsccQuicksightThemeConfigurationSheetTileLayoutMargin {
}

export function dataAwsccQuicksightThemeConfigurationSheetTileLayoutMarginToTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTileLayoutMargin): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationSheetTileLayoutMarginToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTileLayoutMargin): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationSheetTileLayout {
}

export function dataAwsccQuicksightThemeConfigurationSheetTileLayoutToTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTileLayout): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationSheetTileLayoutToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheetTileLayout): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationSheetTileLayoutOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationSheetTileLayout | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationSheetTileLayout | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // gutter - computed: true, optional: false, required: false
  private _gutter = new DataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterOutputReference(this, "gutter");
  public get gutter() {
    return this._gutter;
  }

  // margin - computed: true, optional: false, required: false
  private _margin = new DataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterOutputReference(this, "margin");
  public get margin() {
    return this._margin;
  }
}
export interface DataAwsccQuicksightThemeConfigurationSheet {
}

export function dataAwsccQuicksightThemeConfigurationSheetToTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheet): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationSheetToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationSheet): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationSheetOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationSheet | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationSheet | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // background - computed: true, optional: false, required: false
  private _background = new DataAwsccQuicksightThemeConfigurationSheetBackgroundOutputReference(this, "background");
  public get background() {
    return this._background;
  }

  // tile - computed: true, optional: false, required: false
  private _tile = new DataAwsccQuicksightThemeConfigurationSheetTileOutputReference(this, "tile");
  public get tile() {
    return this._tile;
  }

  // tile_layout - computed: true, optional: false, required: false
  private _tileLayout = new DataAwsccQuicksightThemeConfigurationSheetTileLayoutOutputReference(this, "tile_layout");
  public get tileLayout() {
    return this._tileLayout;
  }
}
export interface DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSize): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSize): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSize | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSize | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // absolute - computed: true, optional: false, required: false
  public get absolute() {
    return this.getStringAttribute('absolute');
  }
}
export interface DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeight): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeight): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeight | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeight | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }
}
export interface DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // font_color - computed: true, optional: false, required: false
  public get fontColor() {
    return this.getStringAttribute('font_color');
  }

  // font_decoration - computed: true, optional: false, required: false
  public get fontDecoration() {
    return this.getStringAttribute('font_decoration');
  }

  // font_family - computed: true, optional: false, required: false
  public get fontFamily() {
    return this.getStringAttribute('font_family');
  }

  // font_size - computed: true, optional: false, required: false
  private _fontSize = new DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeOutputReference(this, "font_size");
  public get fontSize() {
    return this._fontSize;
  }

  // font_style - computed: true, optional: false, required: false
  public get fontStyle() {
    return this.getStringAttribute('font_style');
  }

  // font_weight - computed: true, optional: false, required: false
  private _fontWeight = new DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightOutputReference(this, "font_weight");
  public get fontWeight() {
    return this._fontWeight;
  }
}
export interface DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyAxisTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyDataLabelFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyFontFamilies {
}

export function dataAwsccQuicksightThemeConfigurationTypographyFontFamiliesToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyFontFamilies): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationTypographyFontFamiliesToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyFontFamilies): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationTypographyFontFamiliesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationTypographyFontFamilies | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationTypographyFontFamilies | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // font_family - computed: true, optional: false, required: false
  public get fontFamily() {
    return this.getStringAttribute('font_family');
  }
}

export class DataAwsccQuicksightThemeConfigurationTypographyFontFamiliesList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccQuicksightThemeConfigurationTypographyFontFamiliesOutputReference {
    return new DataAwsccQuicksightThemeConfigurationTypographyFontFamiliesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyLegendValueFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualSubtitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // font_configuration - computed: true, optional: false, required: false
  private _fontConfiguration = new DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationOutputReference(this, "font_configuration");
  public get fontConfiguration() {
    return this._fontConfiguration;
  }

  // text_alignment - computed: true, optional: false, required: false
  public get textAlignment() {
    return this.getStringAttribute('text_alignment');
  }

  // text_transform - computed: true, optional: false, required: false
  public get textTransform() {
    return this.getStringAttribute('text_transform');
  }
}
export interface DataAwsccQuicksightThemeConfigurationTypography {
}

export function dataAwsccQuicksightThemeConfigurationTypographyToTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypography): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationTypographyToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationTypography): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationTypographyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationTypography | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationTypography | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // axis_label_font_configuration - computed: true, optional: false, required: false
  private _axisLabelFontConfiguration = new DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationOutputReference(this, "axis_label_font_configuration");
  public get axisLabelFontConfiguration() {
    return this._axisLabelFontConfiguration;
  }

  // axis_title_font_configuration - computed: true, optional: false, required: false
  private _axisTitleFontConfiguration = new DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationOutputReference(this, "axis_title_font_configuration");
  public get axisTitleFontConfiguration() {
    return this._axisTitleFontConfiguration;
  }

  // data_label_font_configuration - computed: true, optional: false, required: false
  private _dataLabelFontConfiguration = new DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationOutputReference(this, "data_label_font_configuration");
  public get dataLabelFontConfiguration() {
    return this._dataLabelFontConfiguration;
  }

  // font_families - computed: true, optional: false, required: false
  private _fontFamilies = new DataAwsccQuicksightThemeConfigurationTypographyFontFamiliesList(this, "font_families", false);
  public get fontFamilies() {
    return this._fontFamilies;
  }

  // legend_title_font_configuration - computed: true, optional: false, required: false
  private _legendTitleFontConfiguration = new DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationOutputReference(this, "legend_title_font_configuration");
  public get legendTitleFontConfiguration() {
    return this._legendTitleFontConfiguration;
  }

  // legend_value_font_configuration - computed: true, optional: false, required: false
  private _legendValueFontConfiguration = new DataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationOutputReference(this, "legend_value_font_configuration");
  public get legendValueFontConfiguration() {
    return this._legendValueFontConfiguration;
  }

  // visual_subtitle_font_configuration - computed: true, optional: false, required: false
  private _visualSubtitleFontConfiguration = new DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationOutputReference(this, "visual_subtitle_font_configuration");
  public get visualSubtitleFontConfiguration() {
    return this._visualSubtitleFontConfiguration;
  }

  // visual_title_font_configuration - computed: true, optional: false, required: false
  private _visualTitleFontConfiguration = new DataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationOutputReference(this, "visual_title_font_configuration");
  public get visualTitleFontConfiguration() {
    return this._visualTitleFontConfiguration;
  }
}
export interface DataAwsccQuicksightThemeConfigurationUiColorPalette {
}

export function dataAwsccQuicksightThemeConfigurationUiColorPaletteToTerraform(struct?: DataAwsccQuicksightThemeConfigurationUiColorPalette): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationUiColorPaletteToHclTerraform(struct?: DataAwsccQuicksightThemeConfigurationUiColorPalette): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationUiColorPaletteOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfigurationUiColorPalette | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfigurationUiColorPalette | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // accent - computed: true, optional: false, required: false
  public get accent() {
    return this.getStringAttribute('accent');
  }

  // accent_foreground - computed: true, optional: false, required: false
  public get accentForeground() {
    return this.getStringAttribute('accent_foreground');
  }

  // danger - computed: true, optional: false, required: false
  public get danger() {
    return this.getStringAttribute('danger');
  }

  // danger_foreground - computed: true, optional: false, required: false
  public get dangerForeground() {
    return this.getStringAttribute('danger_foreground');
  }

  // dimension - computed: true, optional: false, required: false
  public get dimension() {
    return this.getStringAttribute('dimension');
  }

  // dimension_foreground - computed: true, optional: false, required: false
  public get dimensionForeground() {
    return this.getStringAttribute('dimension_foreground');
  }

  // measure - computed: true, optional: false, required: false
  public get measure() {
    return this.getStringAttribute('measure');
  }

  // measure_foreground - computed: true, optional: false, required: false
  public get measureForeground() {
    return this.getStringAttribute('measure_foreground');
  }

  // primary_background - computed: true, optional: false, required: false
  public get primaryBackground() {
    return this.getStringAttribute('primary_background');
  }

  // primary_foreground - computed: true, optional: false, required: false
  public get primaryForeground() {
    return this.getStringAttribute('primary_foreground');
  }

  // secondary_background - computed: true, optional: false, required: false
  public get secondaryBackground() {
    return this.getStringAttribute('secondary_background');
  }

  // secondary_foreground - computed: true, optional: false, required: false
  public get secondaryForeground() {
    return this.getStringAttribute('secondary_foreground');
  }

  // success - computed: true, optional: false, required: false
  public get success() {
    return this.getStringAttribute('success');
  }

  // success_foreground - computed: true, optional: false, required: false
  public get successForeground() {
    return this.getStringAttribute('success_foreground');
  }

  // warning - computed: true, optional: false, required: false
  public get warning() {
    return this.getStringAttribute('warning');
  }

  // warning_foreground - computed: true, optional: false, required: false
  public get warningForeground() {
    return this.getStringAttribute('warning_foreground');
  }
}
export interface DataAwsccQuicksightThemeConfiguration {
}

export function dataAwsccQuicksightThemeConfigurationToTerraform(struct?: DataAwsccQuicksightThemeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // data_color_palette - computed: true, optional: false, required: false
  private _dataColorPalette = new DataAwsccQuicksightThemeConfigurationDataColorPaletteOutputReference(this, "data_color_palette");
  public get dataColorPalette() {
    return this._dataColorPalette;
  }

  // sheet - computed: true, optional: false, required: false
  private _sheet = new DataAwsccQuicksightThemeConfigurationSheetOutputReference(this, "sheet");
  public get sheet() {
    return this._sheet;
  }

  // typography - computed: true, optional: false, required: false
  private _typography = new DataAwsccQuicksightThemeConfigurationTypographyOutputReference(this, "typography");
  public get typography() {
    return this._typography;
  }

  // ui_color_palette - computed: true, optional: false, required: false
  private _uiColorPalette = new DataAwsccQuicksightThemeConfigurationUiColorPaletteOutputReference(this, "ui_color_palette");
  public get uiColorPalette() {
    return this._uiColorPalette;
  }
}
export interface DataAwsccQuicksightThemePermissions {
}

export function dataAwsccQuicksightThemePermissionsToTerraform(struct?: DataAwsccQuicksightThemePermissions): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemePermissionsToHclTerraform(struct?: DataAwsccQuicksightThemePermissions): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemePermissionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccQuicksightThemePermissions | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemePermissions | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actions - computed: true, optional: false, required: false
  public get actions() {
    return this.getListAttribute('actions');
  }

  // principal - computed: true, optional: false, required: false
  public get principal() {
    return this.getStringAttribute('principal');
  }
}

export class DataAwsccQuicksightThemePermissionsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccQuicksightThemePermissionsOutputReference {
    return new DataAwsccQuicksightThemePermissionsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccQuicksightThemeTags {
}

export function dataAwsccQuicksightThemeTagsToTerraform(struct?: DataAwsccQuicksightThemeTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeTagsToHclTerraform(struct?: DataAwsccQuicksightThemeTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeTagsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccQuicksightThemeTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeTags | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // key - computed: true, optional: false, required: false
  public get key() {
    return this.getStringAttribute('key');
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getStringAttribute('value');
  }
}

export class DataAwsccQuicksightThemeTagsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccQuicksightThemeTagsOutputReference {
    return new DataAwsccQuicksightThemeTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccQuicksightThemeVersionConfigurationDataColorPalette {
}

export function dataAwsccQuicksightThemeVersionConfigurationDataColorPaletteToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationDataColorPalette): any {
  return dataAwsccQuicksightThemeConfigurationDataColorPaletteToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationDataColorPaletteToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationDataColorPalette): any {
  return dataAwsccQuicksightThemeConfigurationDataColorPaletteToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationSheetBackground {
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetBackgroundToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetBackground): any {
  return dataAwsccQuicksightThemeConfigurationSheetBackgroundToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetBackgroundToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetBackground): any {
  return dataAwsccQuicksightThemeConfigurationSheetBackgroundToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationSheetTileBorder {
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileBorderToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTileBorder): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileBorderToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileBorderToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTileBorder): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileBorderToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationSheetTile {
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTile): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTile): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutGutter {
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutGutterToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutGutter): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutGutterToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutGutter): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutMargin {
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutMarginToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutMargin): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutMarginToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutMargin): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileLayoutGutterToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationSheetTileLayout {
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTileLayout): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileLayoutToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetTileLayoutToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheetTileLayout): any {
  return dataAwsccQuicksightThemeConfigurationSheetTileLayoutToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationSheet {
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheet): any {
  return dataAwsccQuicksightThemeConfigurationSheetToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationSheetToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationSheet): any {
  return dataAwsccQuicksightThemeConfigurationSheetToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisLabelFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyAxisTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyDataLabelFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyFontFamilies {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyFontFamiliesToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyFontFamilies): any {
  return dataAwsccQuicksightThemeConfigurationTypographyFontFamiliesToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyFontFamiliesToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyFontFamilies): any {
  return dataAwsccQuicksightThemeConfigurationTypographyFontFamiliesToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyLegendValueFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualSubtitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSize {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSizeToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSizeToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontSize): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontSizeToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeight {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeightToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeightToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationFontWeight): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationFontWeightToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyAxisLabelFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypographyVisualTitleFontConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationTypographyVisualTitleFontConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationTypography {
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypography): any {
  return dataAwsccQuicksightThemeConfigurationTypographyToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationTypographyToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationTypography): any {
  return dataAwsccQuicksightThemeConfigurationTypographyToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfigurationUiColorPalette {
}

export function dataAwsccQuicksightThemeVersionConfigurationUiColorPaletteToTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationUiColorPalette): any {
  return dataAwsccQuicksightThemeConfigurationUiColorPaletteToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationUiColorPaletteToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfigurationUiColorPalette): any {
  return dataAwsccQuicksightThemeConfigurationUiColorPaletteToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionConfiguration {
}

export function dataAwsccQuicksightThemeVersionConfigurationToTerraform(struct?: DataAwsccQuicksightThemeVersionConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationToTerraform(struct);
}

export function dataAwsccQuicksightThemeVersionConfigurationToHclTerraform(struct?: DataAwsccQuicksightThemeVersionConfiguration): any {
  return dataAwsccQuicksightThemeConfigurationToHclTerraform(struct);
}
export interface DataAwsccQuicksightThemeVersionErrors {
}

export function dataAwsccQuicksightThemeVersionErrorsToTerraform(struct?: DataAwsccQuicksightThemeVersionErrors): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeVersionErrorsToHclTerraform(struct?: DataAwsccQuicksightThemeVersionErrors): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeVersionErrorsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsccQuicksightThemeVersionErrors | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeVersionErrors | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // message - computed: true, optional: false, required: false
  public get message() {
    return this.getStringAttribute('message');
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
  }
}

export class DataAwsccQuicksightThemeVersionErrorsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsccQuicksightThemeVersionErrorsOutputReference {
    return new DataAwsccQuicksightThemeVersionErrorsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsccQuicksightThemeVersion {
}

export function dataAwsccQuicksightThemeVersionToTerraform(struct?: DataAwsccQuicksightThemeVersion): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccQuicksightThemeVersionToHclTerraform(struct?: DataAwsccQuicksightThemeVersion): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccQuicksightThemeVersionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccQuicksightThemeVersion | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccQuicksightThemeVersion | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // base_theme_id - computed: true, optional: false, required: false
  public get baseThemeId() {
    return this.getStringAttribute('base_theme_id');
  }

  // configuration - computed: true, optional: false, required: false
  private _configuration = new DataAwsccQuicksightThemeConfigurationOutputReference(this, "configuration");
  public get configuration() {
    return this._configuration;
  }

  // created_time - computed: true, optional: false, required: false
  public get createdTime() {
    return this.getStringAttribute('created_time');
  }

  // description - computed: true, optional: false, required: false
  public get description() {
    return this.getStringAttribute('description');
  }

  // errors - computed: true, optional: false, required: false
  private _errors = new DataAwsccQuicksightThemeVersionErrorsList(this, "errors", false);
  public get errors() {
    return this._errors;
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // version_number - computed: true, optional: false, required: false
  public get versionNumber() {
    return this.getNumberAttribute('version_number');
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/quicksight_theme awscc_quicksight_theme}
*/
export class DataAwsccQuicksightTheme extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_quicksight_theme";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsccQuicksightTheme resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsccQuicksightTheme to import
  * @param importFromId The id of the existing DataAwsccQuicksightTheme that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/quicksight_theme#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsccQuicksightTheme to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_quicksight_theme", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/quicksight_theme awscc_quicksight_theme} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsccQuicksightThemeConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsccQuicksightThemeConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_quicksight_theme',
      terraformGeneratorMetadata: {
        providerName: 'awscc',
        providerVersion: '1.112.0',
        providerVersionConstraint: '~> 1.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._id = config.id;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // aws_account_id - computed: true, optional: false, required: false
  public get awsAccountId() {
    return this.getStringAttribute('aws_account_id');
  }

  // base_theme_id - computed: true, optional: false, required: false
  public get baseThemeId() {
    return this.getStringAttribute('base_theme_id');
  }

  // configuration - computed: true, optional: false, required: false
  private _configuration = new DataAwsccQuicksightThemeConfigurationOutputReference(this, "configuration");
  public get configuration() {
    return this._configuration;
  }

  // created_time - computed: true, optional: false, required: false
  public get createdTime() {
    return this.getStringAttribute('created_time');
  }

  // id - computed: false, optional: false, required: true
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // last_updated_time - computed: true, optional: false, required: false
  public get lastUpdatedTime() {
    return this.getStringAttribute('last_updated_time');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // permissions - computed: true, optional: false, required: false
  private _permissions = new DataAwsccQuicksightThemePermissionsList(this, "permissions", false);
  public get permissions() {
    return this._permissions;
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsccQuicksightThemeTagsList(this, "tags", false);
  public get tags() {
    return this._tags;
  }

  // theme_id - computed: true, optional: false, required: false
  public get themeId() {
    return this.getStringAttribute('theme_id');
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
  }

  // version - computed: true, optional: false, required: false
  private _version = new DataAwsccQuicksightThemeVersionOutputReference(this, "version");
  public get version() {
    return this._version;
  }

  // version_description - computed: true, optional: false, required: false
  public get versionDescription() {
    return this.getStringAttribute('version_description');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      id: cdktn.stringToTerraform(this._id),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
