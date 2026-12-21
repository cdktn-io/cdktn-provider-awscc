/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform,
lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform,
LexBotBotLocalesSlotTypesSlotTypeValuesSampleValueOutputReference } from './structs400';
export interface LexBotBotFileS3Location {
  /**
  * An Amazon S3 bucket in the same AWS Region as your function. The bucket can be in a different AWS account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#s3_bucket LexBot#s3_bucket}
  */
  readonly s3Bucket?: string;
  /**
  * The Amazon S3 key of the deployment package.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#s3_object_key LexBot#s3_object_key}
  */
  readonly s3ObjectKey?: string;
  /**
  * For versioned objects, the version of the deployment package object to use. If not specified, the current object version will be used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#s3_object_version LexBot#s3_object_version}
  */
  readonly s3ObjectVersion?: string;
}

export function lexBotBotFileS3LocationToTerraform(struct?: LexBotBotFileS3Location | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    s3_bucket: cdktn.stringToTerraform(struct!.s3Bucket),
    s3_object_key: cdktn.stringToTerraform(struct!.s3ObjectKey),
    s3_object_version: cdktn.stringToTerraform(struct!.s3ObjectVersion),
  }
}


export function lexBotBotFileS3LocationToHclTerraform(struct?: LexBotBotFileS3Location | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    s3_bucket: {
      value: cdktn.stringToHclTerraform(struct!.s3Bucket),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    s3_object_key: {
      value: cdktn.stringToHclTerraform(struct!.s3ObjectKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    s3_object_version: {
      value: cdktn.stringToHclTerraform(struct!.s3ObjectVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotFileS3LocationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotFileS3Location | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._s3Bucket !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Bucket = this._s3Bucket;
    }
    if (this._s3ObjectKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3ObjectKey = this._s3ObjectKey;
    }
    if (this._s3ObjectVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3ObjectVersion = this._s3ObjectVersion;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotFileS3Location | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._s3Bucket = undefined;
      this._s3ObjectKey = undefined;
      this._s3ObjectVersion = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._s3Bucket = value.s3Bucket;
      this._s3ObjectKey = value.s3ObjectKey;
      this._s3ObjectVersion = value.s3ObjectVersion;
    }
  }

  // s3_bucket - computed: true, optional: true, required: false
  private _s3Bucket?: string; 
  public get s3Bucket() {
    return this.getStringAttribute('s3_bucket');
  }
  public set s3Bucket(value: string) {
    this._s3Bucket = value;
  }
  public resetS3Bucket() {
    this._s3Bucket = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3BucketInput() {
    return this._s3Bucket;
  }

  // s3_object_key - computed: true, optional: true, required: false
  private _s3ObjectKey?: string; 
  public get s3ObjectKey() {
    return this.getStringAttribute('s3_object_key');
  }
  public set s3ObjectKey(value: string) {
    this._s3ObjectKey = value;
  }
  public resetS3ObjectKey() {
    this._s3ObjectKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3ObjectKeyInput() {
    return this._s3ObjectKey;
  }

  // s3_object_version - computed: true, optional: true, required: false
  private _s3ObjectVersion?: string; 
  public get s3ObjectVersion() {
    return this.getStringAttribute('s3_object_version');
  }
  public set s3ObjectVersion(value: string) {
    this._s3ObjectVersion = value;
  }
  public resetS3ObjectVersion() {
    this._s3ObjectVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get s3ObjectVersionInput() {
    return this._s3ObjectVersion;
  }
}
export interface LexBotBotLocalesCustomVocabularyCustomVocabularyItems {
  /**
  * Phrase that should be recognized.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#phrase LexBot#phrase}
  */
  readonly phrase?: string;
  /**
  * The degree to which the phrase recognition is boosted.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#weight LexBot#weight}
  */
  readonly weight?: number;
}

export function lexBotBotLocalesCustomVocabularyCustomVocabularyItemsToTerraform(struct?: LexBotBotLocalesCustomVocabularyCustomVocabularyItems | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    phrase: cdktn.stringToTerraform(struct!.phrase),
    weight: cdktn.numberToTerraform(struct!.weight),
  }
}


export function lexBotBotLocalesCustomVocabularyCustomVocabularyItemsToHclTerraform(struct?: LexBotBotLocalesCustomVocabularyCustomVocabularyItems | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    phrase: {
      value: cdktn.stringToHclTerraform(struct!.phrase),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    weight: {
      value: cdktn.numberToHclTerraform(struct!.weight),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesCustomVocabularyCustomVocabularyItemsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesCustomVocabularyCustomVocabularyItems | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._phrase !== undefined) {
      hasAnyValues = true;
      internalValueResult.phrase = this._phrase;
    }
    if (this._weight !== undefined) {
      hasAnyValues = true;
      internalValueResult.weight = this._weight;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesCustomVocabularyCustomVocabularyItems | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._phrase = undefined;
      this._weight = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._phrase = value.phrase;
      this._weight = value.weight;
    }
  }

  // phrase - computed: true, optional: true, required: false
  private _phrase?: string; 
  public get phrase() {
    return this.getStringAttribute('phrase');
  }
  public set phrase(value: string) {
    this._phrase = value;
  }
  public resetPhrase() {
    this._phrase = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get phraseInput() {
    return this._phrase;
  }

  // weight - computed: true, optional: true, required: false
  private _weight?: number; 
  public get weight() {
    return this.getNumberAttribute('weight');
  }
  public set weight(value: number) {
    this._weight = value;
  }
  public resetWeight() {
    this._weight = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get weightInput() {
    return this._weight;
  }
}

export class LexBotBotLocalesCustomVocabularyCustomVocabularyItemsList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesCustomVocabularyCustomVocabularyItems[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesCustomVocabularyCustomVocabularyItemsOutputReference {
    return new LexBotBotLocalesCustomVocabularyCustomVocabularyItemsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesCustomVocabulary {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_vocabulary_items LexBot#custom_vocabulary_items}
  */
  readonly customVocabularyItems?: LexBotBotLocalesCustomVocabularyCustomVocabularyItems[] | cdktn.IResolvable;
}

export function lexBotBotLocalesCustomVocabularyToTerraform(struct?: LexBotBotLocalesCustomVocabulary | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    custom_vocabulary_items: cdktn.listMapper(lexBotBotLocalesCustomVocabularyCustomVocabularyItemsToTerraform, false)(struct!.customVocabularyItems),
  }
}


export function lexBotBotLocalesCustomVocabularyToHclTerraform(struct?: LexBotBotLocalesCustomVocabulary | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    custom_vocabulary_items: {
      value: cdktn.listMapperHcl(lexBotBotLocalesCustomVocabularyCustomVocabularyItemsToHclTerraform, false)(struct!.customVocabularyItems),
      isBlock: true,
      type: "set",
      storageClassType: "LexBotBotLocalesCustomVocabularyCustomVocabularyItemsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesCustomVocabularyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesCustomVocabulary | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._customVocabularyItems?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.customVocabularyItems = this._customVocabularyItems?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesCustomVocabulary | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._customVocabularyItems.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._customVocabularyItems.internalValue = value.customVocabularyItems;
    }
  }

  // custom_vocabulary_items - computed: true, optional: true, required: false
  private _customVocabularyItems = new LexBotBotLocalesCustomVocabularyCustomVocabularyItemsList(this, "custom_vocabulary_items", true);
  public get customVocabularyItems() {
    return this._customVocabularyItems;
  }
  public putCustomVocabularyItems(value: LexBotBotLocalesCustomVocabularyCustomVocabularyItems[] | cdktn.IResolvable) {
    this._customVocabularyItems.internalValue = value;
  }
  public resetCustomVocabularyItems() {
    this._customVocabularyItems.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customVocabularyItemsInput() {
    return this._customVocabularyItems.internalValue;
  }
}
export interface LexBotBotLocalesIntentsDialogCodeHook {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#enabled LexBot#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsDialogCodeHookToTerraform(struct?: LexBotBotLocalesIntentsDialogCodeHook | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function lexBotBotLocalesIntentsDialogCodeHookToHclTerraform(struct?: LexBotBotLocalesIntentsDialogCodeHook | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsDialogCodeHookOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsDialogCodeHook | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsDialogCodeHook | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
    }
  }

  // enabled - computed: true, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroups {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroups | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroupsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroups | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponse {
  /**
  * Determines whether the user can interrupt the start message while it is playing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * The delay between when the Lambda fulfillment function starts running and the start message is played. If the Lambda function returns before the delay is over, the start message isn't played.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#delay_in_seconds LexBot#delay_in_seconds}
  */
  readonly delayInSeconds?: number;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups LexBot#message_groups}
  */
  readonly messageGroups?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroups[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_interrupt: cdktn.booleanToTerraform(struct!.allowInterrupt),
    delay_in_seconds: cdktn.numberToTerraform(struct!.delayInSeconds),
    message_groups: cdktn.listMapper(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform, false)(struct!.messageGroups),
  }
}


export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_interrupt: {
      value: cdktn.booleanToHclTerraform(struct!.allowInterrupt),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    delay_in_seconds: {
      value: cdktn.numberToHclTerraform(struct!.delayInSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    message_groups: {
      value: cdktn.listMapperHcl(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform, false)(struct!.messageGroups),
      isBlock: true,
      type: "list",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponse | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowInterrupt !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowInterrupt = this._allowInterrupt;
    }
    if (this._delayInSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.delayInSeconds = this._delayInSeconds;
    }
    if (this._messageGroups?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.messageGroups = this._messageGroups?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponse | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowInterrupt = undefined;
      this._delayInSeconds = undefined;
      this._messageGroups.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowInterrupt = value.allowInterrupt;
      this._delayInSeconds = value.delayInSeconds;
      this._messageGroups.internalValue = value.messageGroups;
    }
  }

  // allow_interrupt - computed: true, optional: true, required: false
  private _allowInterrupt?: boolean | cdktn.IResolvable; 
  public get allowInterrupt() {
    return this.getBooleanAttribute('allow_interrupt');
  }
  public set allowInterrupt(value: boolean | cdktn.IResolvable) {
    this._allowInterrupt = value;
  }
  public resetAllowInterrupt() {
    this._allowInterrupt = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowInterruptInput() {
    return this._allowInterrupt;
  }

  // delay_in_seconds - computed: true, optional: true, required: false
  private _delayInSeconds?: number; 
  public get delayInSeconds() {
    return this.getNumberAttribute('delay_in_seconds');
  }
  public set delayInSeconds(value: number) {
    this._delayInSeconds = value;
  }
  public resetDelayInSeconds() {
    this._delayInSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get delayInSecondsInput() {
    return this._delayInSeconds;
  }

  // message_groups - computed: true, optional: true, required: false
  private _messageGroups = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList(this, "message_groups", false);
  public get messageGroups() {
    return this._messageGroups;
  }
  public putMessageGroups(value: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroups[] | cdktn.IResolvable) {
    this._messageGroups.internalValue = value;
  }
  public resetMessageGroups() {
    this._messageGroups.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageGroupsInput(): LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseMessageGroups[] | cdktn.IResolvable | undefined {
    return this._messageGroups.internalValue;
  }
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroups {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroups | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroupsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroups | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponse {
  /**
  * Determines whether the user can interrupt an update message while it is playing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * The frequency that a message is sent to the user. When the period ends, Amazon Lex chooses a message from the message groups and plays it to the user. If the fulfillment Lambda returns before the first period ends, an update message is not played to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#frequency_in_seconds LexBot#frequency_in_seconds}
  */
  readonly frequencyInSeconds?: number;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups LexBot#message_groups}
  */
  readonly messageGroups?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroups[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_interrupt: cdktn.booleanToTerraform(struct!.allowInterrupt),
    frequency_in_seconds: cdktn.numberToTerraform(struct!.frequencyInSeconds),
    message_groups: cdktn.listMapper(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform, false)(struct!.messageGroups),
  }
}


export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_interrupt: {
      value: cdktn.booleanToHclTerraform(struct!.allowInterrupt),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    frequency_in_seconds: {
      value: cdktn.numberToHclTerraform(struct!.frequencyInSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    message_groups: {
      value: cdktn.listMapperHcl(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform, false)(struct!.messageGroups),
      isBlock: true,
      type: "list",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponse | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowInterrupt !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowInterrupt = this._allowInterrupt;
    }
    if (this._frequencyInSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.frequencyInSeconds = this._frequencyInSeconds;
    }
    if (this._messageGroups?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.messageGroups = this._messageGroups?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponse | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowInterrupt = undefined;
      this._frequencyInSeconds = undefined;
      this._messageGroups.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowInterrupt = value.allowInterrupt;
      this._frequencyInSeconds = value.frequencyInSeconds;
      this._messageGroups.internalValue = value.messageGroups;
    }
  }

  // allow_interrupt - computed: true, optional: true, required: false
  private _allowInterrupt?: boolean | cdktn.IResolvable; 
  public get allowInterrupt() {
    return this.getBooleanAttribute('allow_interrupt');
  }
  public set allowInterrupt(value: boolean | cdktn.IResolvable) {
    this._allowInterrupt = value;
  }
  public resetAllowInterrupt() {
    this._allowInterrupt = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowInterruptInput() {
    return this._allowInterrupt;
  }

  // frequency_in_seconds - computed: true, optional: true, required: false
  private _frequencyInSeconds?: number; 
  public get frequencyInSeconds() {
    return this.getNumberAttribute('frequency_in_seconds');
  }
  public set frequencyInSeconds(value: number) {
    this._frequencyInSeconds = value;
  }
  public resetFrequencyInSeconds() {
    this._frequencyInSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get frequencyInSecondsInput() {
    return this._frequencyInSeconds;
  }

  // message_groups - computed: true, optional: true, required: false
  private _messageGroups = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList(this, "message_groups", false);
  public get messageGroups() {
    return this._messageGroups;
  }
  public putMessageGroups(value: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroups[] | cdktn.IResolvable) {
    this._messageGroups.internalValue = value;
  }
  public resetMessageGroups() {
    this._messageGroups.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageGroupsInput(): LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseMessageGroups[] | cdktn.IResolvable | undefined {
    return this._messageGroups.internalValue;
  }
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecification {
  /**
  * Determines whether fulfillment updates are sent to the user. When this field is true, updates are sent.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#active LexBot#active}
  */
  readonly active?: boolean | cdktn.IResolvable;
  /**
  * Provides settings for a message that is sent to the user when a fulfillment Lambda function starts running.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#start_response LexBot#start_response}
  */
  readonly startResponse?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponse;
  /**
  * The length of time that the fulfillment Lambda function should run before it times out.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#timeout_in_seconds LexBot#timeout_in_seconds}
  */
  readonly timeoutInSeconds?: number;
  /**
  * Provides settings for a message that is sent periodically to the user while a fulfillment Lambda function is running.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#update_response LexBot#update_response}
  */
  readonly updateResponse?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponse;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    active: cdktn.booleanToTerraform(struct!.active),
    start_response: lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseToTerraform(struct!.startResponse),
    timeout_in_seconds: cdktn.numberToTerraform(struct!.timeoutInSeconds),
    update_response: lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseToTerraform(struct!.updateResponse),
  }
}


export function lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    active: {
      value: cdktn.booleanToHclTerraform(struct!.active),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    start_response: {
      value: lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseToHclTerraform(struct!.startResponse),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponse",
    },
    timeout_in_seconds: {
      value: cdktn.numberToHclTerraform(struct!.timeoutInSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    update_response: {
      value: lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseToHclTerraform(struct!.updateResponse),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponse",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._active !== undefined) {
      hasAnyValues = true;
      internalValueResult.active = this._active;
    }
    if (this._startResponse?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.startResponse = this._startResponse?.internalValue;
    }
    if (this._timeoutInSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeoutInSeconds = this._timeoutInSeconds;
    }
    if (this._updateResponse?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.updateResponse = this._updateResponse?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._active = undefined;
      this._startResponse.internalValue = undefined;
      this._timeoutInSeconds = undefined;
      this._updateResponse.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._active = value.active;
      this._startResponse.internalValue = value.startResponse;
      this._timeoutInSeconds = value.timeoutInSeconds;
      this._updateResponse.internalValue = value.updateResponse;
    }
  }

  // active - computed: true, optional: true, required: false
  private _active?: boolean | cdktn.IResolvable; 
  public get active() {
    return this.getBooleanAttribute('active');
  }
  public set active(value: boolean | cdktn.IResolvable) {
    this._active = value;
  }
  public resetActive() {
    this._active = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get activeInput() {
    return this._active;
  }

  // start_response - computed: true, optional: true, required: false
  private _startResponse = new LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponseOutputReference(this, "start_response");
  public get startResponse() {
    return this._startResponse;
  }
  public putStartResponse(value: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationStartResponse) {
    this._startResponse.internalValue = value;
  }
  public resetStartResponse() {
    this._startResponse.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get startResponseInput() {
    return this._startResponse.internalValue;
  }

  // timeout_in_seconds - computed: true, optional: true, required: false
  private _timeoutInSeconds?: number; 
  public get timeoutInSeconds() {
    return this.getNumberAttribute('timeout_in_seconds');
  }
  public set timeoutInSeconds(value: number) {
    this._timeoutInSeconds = value;
  }
  public resetTimeoutInSeconds() {
    this._timeoutInSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutInSecondsInput() {
    return this._timeoutInSeconds;
  }

  // update_response - computed: true, optional: true, required: false
  private _updateResponse = new LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponseOutputReference(this, "update_response");
  public get updateResponse() {
    return this._updateResponse;
  }
  public putUpdateResponse(value: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationUpdateResponse) {
    this._updateResponse.internalValue = value;
  }
  public resetUpdateResponse() {
    this._updateResponse.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get updateResponseInput() {
    return this._updateResponse.internalValue;
  }
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponse {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseMessageGroupsListStruct[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponseToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponse {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseMessageGroupsListStruct[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponseToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponse {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseMessageGroupsListStruct[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct);
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponseToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecification {
  /**
  * A list of message groups that Amazon Lex uses to respond the user input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#failure_response LexBot#failure_response}
  */
  readonly failureResponse?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponse;
  /**
  * A list of message groups that Amazon Lex uses to respond the user input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#success_response LexBot#success_response}
  */
  readonly successResponse?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponse;
  /**
  * A list of message groups that Amazon Lex uses to respond the user input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#timeout_response LexBot#timeout_response}
  */
  readonly timeoutResponse?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponse;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    failure_response: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct!.failureResponse),
    success_response: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct!.successResponse),
    timeout_response: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct!.timeoutResponse),
  }
}


export function lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    failure_response: {
      value: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct!.failureResponse),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponse",
    },
    success_response: {
      value: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct!.successResponse),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponse",
    },
    timeout_response: {
      value: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct!.timeoutResponse),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponse",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._failureResponse?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.failureResponse = this._failureResponse?.internalValue;
    }
    if (this._successResponse?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.successResponse = this._successResponse?.internalValue;
    }
    if (this._timeoutResponse?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeoutResponse = this._timeoutResponse?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._failureResponse.internalValue = undefined;
      this._successResponse.internalValue = undefined;
      this._timeoutResponse.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._failureResponse.internalValue = value.failureResponse;
      this._successResponse.internalValue = value.successResponse;
      this._timeoutResponse.internalValue = value.timeoutResponse;
    }
  }

  // failure_response - computed: true, optional: true, required: false
  private _failureResponse = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseOutputReference(this, "failure_response");
  public get failureResponse() {
    return this._failureResponse;
  }
  public putFailureResponse(value: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponse) {
    this._failureResponse.internalValue = value;
  }
  public resetFailureResponse() {
    this._failureResponse.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get failureResponseInput(): LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationFailureResponse | cdktn.IResolvable | undefined {
    return this._failureResponse.internalValue;
  }

  // success_response - computed: true, optional: true, required: false
  private _successResponse = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseOutputReference(this, "success_response");
  public get successResponse() {
    return this._successResponse;
  }
  public putSuccessResponse(value: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponse) {
    this._successResponse.internalValue = value;
  }
  public resetSuccessResponse() {
    this._successResponse.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get successResponseInput(): LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationSuccessResponse | cdktn.IResolvable | undefined {
    return this._successResponse.internalValue;
  }

  // timeout_response - computed: true, optional: true, required: false
  private _timeoutResponse = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseOutputReference(this, "timeout_response");
  public get timeoutResponse() {
    return this._timeoutResponse;
  }
  public putTimeoutResponse(value: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponse) {
    this._timeoutResponse.internalValue = value;
  }
  public resetTimeoutResponse() {
    this._timeoutResponse.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutResponseInput(): LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationTimeoutResponse | cdktn.IResolvable | undefined {
    return this._timeoutResponse.internalValue;
  }
}
export interface LexBotBotLocalesIntentsFulfillmentCodeHook {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#enabled LexBot#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Provides information for updating the user on the progress of fulfilling an intent.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#fulfillment_updates_specification LexBot#fulfillment_updates_specification}
  */
  readonly fulfillmentUpdatesSpecification?: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecification;
  /**
  * Provides information for updating the user on the progress of fulfilling an intent.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#post_fulfillment_status_specification LexBot#post_fulfillment_status_specification}
  */
  readonly postFulfillmentStatusSpecification?: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecification;
}

export function lexBotBotLocalesIntentsFulfillmentCodeHookToTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHook | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    fulfillment_updates_specification: lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationToTerraform(struct!.fulfillmentUpdatesSpecification),
    post_fulfillment_status_specification: lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationToTerraform(struct!.postFulfillmentStatusSpecification),
  }
}


export function lexBotBotLocalesIntentsFulfillmentCodeHookToHclTerraform(struct?: LexBotBotLocalesIntentsFulfillmentCodeHook | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    fulfillment_updates_specification: {
      value: lexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationToHclTerraform(struct!.fulfillmentUpdatesSpecification),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecification",
    },
    post_fulfillment_status_specification: {
      value: lexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationToHclTerraform(struct!.postFulfillmentStatusSpecification),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecification",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsFulfillmentCodeHookOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsFulfillmentCodeHook | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._fulfillmentUpdatesSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.fulfillmentUpdatesSpecification = this._fulfillmentUpdatesSpecification?.internalValue;
    }
    if (this._postFulfillmentStatusSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.postFulfillmentStatusSpecification = this._postFulfillmentStatusSpecification?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsFulfillmentCodeHook | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
      this._fulfillmentUpdatesSpecification.internalValue = undefined;
      this._postFulfillmentStatusSpecification.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
      this._fulfillmentUpdatesSpecification.internalValue = value.fulfillmentUpdatesSpecification;
      this._postFulfillmentStatusSpecification.internalValue = value.postFulfillmentStatusSpecification;
    }
  }

  // enabled - computed: true, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // fulfillment_updates_specification - computed: true, optional: true, required: false
  private _fulfillmentUpdatesSpecification = new LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecificationOutputReference(this, "fulfillment_updates_specification");
  public get fulfillmentUpdatesSpecification() {
    return this._fulfillmentUpdatesSpecification;
  }
  public putFulfillmentUpdatesSpecification(value: LexBotBotLocalesIntentsFulfillmentCodeHookFulfillmentUpdatesSpecification) {
    this._fulfillmentUpdatesSpecification.internalValue = value;
  }
  public resetFulfillmentUpdatesSpecification() {
    this._fulfillmentUpdatesSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fulfillmentUpdatesSpecificationInput() {
    return this._fulfillmentUpdatesSpecification.internalValue;
  }

  // post_fulfillment_status_specification - computed: true, optional: true, required: false
  private _postFulfillmentStatusSpecification = new LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecificationOutputReference(this, "post_fulfillment_status_specification");
  public get postFulfillmentStatusSpecification() {
    return this._postFulfillmentStatusSpecification;
  }
  public putPostFulfillmentStatusSpecification(value: LexBotBotLocalesIntentsFulfillmentCodeHookPostFulfillmentStatusSpecification) {
    this._postFulfillmentStatusSpecification.internalValue = value;
  }
  public resetPostFulfillmentStatusSpecification() {
    this._postFulfillmentStatusSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get postFulfillmentStatusSpecificationInput() {
    return this._postFulfillmentStatusSpecification.internalValue;
  }
}
export interface LexBotBotLocalesIntentsInputContexts {
  /**
  * The name of the context.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#name LexBot#name}
  */
  readonly name?: string;
}

export function lexBotBotLocalesIntentsInputContextsToTerraform(struct?: LexBotBotLocalesIntentsInputContexts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
  }
}


export function lexBotBotLocalesIntentsInputContextsToHclTerraform(struct?: LexBotBotLocalesIntentsInputContexts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsInputContextsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesIntentsInputContexts | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsInputContexts | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
    }
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }
}

export class LexBotBotLocalesIntentsInputContextsList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesIntentsInputContexts[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesIntentsInputContextsOutputReference {
    return new LexBotBotLocalesIntentsInputContextsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    text: cdktn.stringToTerraform(struct!.text),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    text: {
      value: cdktn.stringToHclTerraform(struct!.text),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._text !== undefined) {
      hasAnyValues = true;
      internalValueResult.text = this._text;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._text = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._text = value.text;
      this._value = value.value;
    }
  }

  // text - computed: true, optional: true, required: false
  private _text?: string; 
  public get text() {
    return this.getStringAttribute('text');
  }
  public set text(value: string) {
    this._text = value;
  }
  public resetText() {
    this._text = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get textInput() {
    return this._text;
  }

  // value - computed: true, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsOutputReference {
    return new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    buttons: cdktn.listMapper(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform, false)(struct!.buttons),
    image_url: cdktn.stringToTerraform(struct!.imageUrl),
    subtitle: cdktn.stringToTerraform(struct!.subtitle),
    title: cdktn.stringToTerraform(struct!.title),
  }
}


export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    buttons: {
      value: cdktn.listMapperHcl(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform, false)(struct!.buttons),
      isBlock: true,
      type: "list",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsList",
    },
    image_url: {
      value: cdktn.stringToHclTerraform(struct!.imageUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    subtitle: {
      value: cdktn.stringToHclTerraform(struct!.subtitle),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title: {
      value: cdktn.stringToHclTerraform(struct!.title),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._buttons?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buttons = this._buttons?.internalValue;
    }
    if (this._imageUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.imageUrl = this._imageUrl;
    }
    if (this._subtitle !== undefined) {
      hasAnyValues = true;
      internalValueResult.subtitle = this._subtitle;
    }
    if (this._title !== undefined) {
      hasAnyValues = true;
      internalValueResult.title = this._title;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._buttons.internalValue = undefined;
      this._imageUrl = undefined;
      this._subtitle = undefined;
      this._title = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._buttons.internalValue = value.buttons;
      this._imageUrl = value.imageUrl;
      this._subtitle = value.subtitle;
      this._title = value.title;
    }
  }

  // buttons - computed: true, optional: true, required: false
  private _buttons = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsList(this, "buttons", false);
  public get buttons() {
    return this._buttons;
  }
  public putButtons(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable) {
    this._buttons.internalValue = value;
  }
  public resetButtons() {
    this._buttons.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get buttonsInput() {
    return this._buttons.internalValue;
  }

  // image_url - computed: true, optional: true, required: false
  private _imageUrl?: string; 
  public get imageUrl() {
    return this.getStringAttribute('image_url');
  }
  public set imageUrl(value: string) {
    this._imageUrl = value;
  }
  public resetImageUrl() {
    this._imageUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get imageUrlInput() {
    return this._imageUrl;
  }

  // subtitle - computed: true, optional: true, required: false
  private _subtitle?: string; 
  public get subtitle() {
    return this.getStringAttribute('subtitle');
  }
  public set subtitle(value: string) {
    this._subtitle = value;
  }
  public resetSubtitle() {
    this._subtitle = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subtitleInput() {
    return this._subtitle;
  }

  // title - computed: true, optional: true, required: false
  private _title?: string; 
  public get title() {
    return this.getStringAttribute('title');
  }
  public set title(value: string) {
    this._title = value;
  }
  public resetTitle() {
    this._title = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleInput() {
    return this._title;
  }
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    custom_payload: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct!.customPayload),
    image_response_card: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct!.imageResponseCard),
    plain_text_message: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct!.plainTextMessage),
    ssml_message: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct!.ssmlMessage),
  }
}


export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    custom_payload: {
      value: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct!.customPayload),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesSlotTypesSlotTypeValuesSampleValue",
    },
    image_response_card: {
      value: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct!.imageResponseCard),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard",
    },
    plain_text_message: {
      value: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct!.plainTextMessage),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesSlotTypesSlotTypeValuesSampleValue",
    },
    ssml_message: {
      value: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct!.ssmlMessage),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesSlotTypesSlotTypeValuesSampleValue",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessage | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._customPayload?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.customPayload = this._customPayload?.internalValue;
    }
    if (this._imageResponseCard?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.imageResponseCard = this._imageResponseCard?.internalValue;
    }
    if (this._plainTextMessage?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.plainTextMessage = this._plainTextMessage?.internalValue;
    }
    if (this._ssmlMessage?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.ssmlMessage = this._ssmlMessage?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessage | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._customPayload.internalValue = undefined;
      this._imageResponseCard.internalValue = undefined;
      this._plainTextMessage.internalValue = undefined;
      this._ssmlMessage.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._customPayload.internalValue = value.customPayload;
      this._imageResponseCard.internalValue = value.imageResponseCard;
      this._plainTextMessage.internalValue = value.plainTextMessage;
      this._ssmlMessage.internalValue = value.ssmlMessage;
    }
  }

  // custom_payload - computed: true, optional: true, required: false
  private _customPayload = new LexBotBotLocalesSlotTypesSlotTypeValuesSampleValueOutputReference(this, "custom_payload");
  public get customPayload() {
    return this._customPayload;
  }
  public putCustomPayload(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageCustomPayload) {
    this._customPayload.internalValue = value;
  }
  public resetCustomPayload() {
    this._customPayload.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customPayloadInput(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable | undefined {
    return this._customPayload.internalValue;
  }

  // image_response_card - computed: true, optional: true, required: false
  private _imageResponseCard = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardOutputReference(this, "image_response_card");
  public get imageResponseCard() {
    return this._imageResponseCard;
  }
  public putImageResponseCard(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard) {
    this._imageResponseCard.internalValue = value;
  }
  public resetImageResponseCard() {
    this._imageResponseCard.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get imageResponseCardInput() {
    return this._imageResponseCard.internalValue;
  }

  // plain_text_message - computed: true, optional: true, required: false
  private _plainTextMessage = new LexBotBotLocalesSlotTypesSlotTypeValuesSampleValueOutputReference(this, "plain_text_message");
  public get plainTextMessage() {
    return this._plainTextMessage;
  }
  public putPlainTextMessage(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessagePlainTextMessage) {
    this._plainTextMessage.internalValue = value;
  }
  public resetPlainTextMessage() {
    this._plainTextMessage.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get plainTextMessageInput(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable | undefined {
    return this._plainTextMessage.internalValue;
  }

  // ssml_message - computed: true, optional: true, required: false
  private _ssmlMessage = new LexBotBotLocalesSlotTypesSlotTypeValuesSampleValueOutputReference(this, "ssml_message");
  public get ssmlMessage() {
    return this._ssmlMessage;
  }
  public putSsmlMessage(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageSsmlMessage) {
    this._ssmlMessage.internalValue = value;
  }
  public resetSsmlMessage() {
    this._ssmlMessage.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ssmlMessageInput(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable | undefined {
    return this._ssmlMessage.internalValue;
  }
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    custom_payload: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct!.customPayload),
    image_response_card: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct!.imageResponseCard),
    plain_text_message: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct!.plainTextMessage),
    ssml_message: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct!.ssmlMessage),
  }
}


export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    custom_payload: {
      value: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct!.customPayload),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesSlotTypesSlotTypeValuesSampleValue",
    },
    image_response_card: {
      value: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct!.imageResponseCard),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCard",
    },
    plain_text_message: {
      value: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct!.plainTextMessage),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesSlotTypesSlotTypeValuesSampleValue",
    },
    ssml_message: {
      value: lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct!.ssmlMessage),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesSlotTypesSlotTypeValuesSampleValue",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariations | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._customPayload?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.customPayload = this._customPayload?.internalValue;
    }
    if (this._imageResponseCard?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.imageResponseCard = this._imageResponseCard?.internalValue;
    }
    if (this._plainTextMessage?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.plainTextMessage = this._plainTextMessage?.internalValue;
    }
    if (this._ssmlMessage?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.ssmlMessage = this._ssmlMessage?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariations | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._customPayload.internalValue = undefined;
      this._imageResponseCard.internalValue = undefined;
      this._plainTextMessage.internalValue = undefined;
      this._ssmlMessage.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._customPayload.internalValue = value.customPayload;
      this._imageResponseCard.internalValue = value.imageResponseCard;
      this._plainTextMessage.internalValue = value.plainTextMessage;
      this._ssmlMessage.internalValue = value.ssmlMessage;
    }
  }

  // custom_payload - computed: true, optional: true, required: false
  private _customPayload = new LexBotBotLocalesSlotTypesSlotTypeValuesSampleValueOutputReference(this, "custom_payload");
  public get customPayload() {
    return this._customPayload;
  }
  public putCustomPayload(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsCustomPayload) {
    this._customPayload.internalValue = value;
  }
  public resetCustomPayload() {
    this._customPayload.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customPayloadInput(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable | undefined {
    return this._customPayload.internalValue;
  }

  // image_response_card - computed: true, optional: true, required: false
  private _imageResponseCard = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardOutputReference(this, "image_response_card");
  public get imageResponseCard() {
    return this._imageResponseCard;
  }
  public putImageResponseCard(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCard) {
    this._imageResponseCard.internalValue = value;
  }
  public resetImageResponseCard() {
    this._imageResponseCard.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get imageResponseCardInput(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable | undefined {
    return this._imageResponseCard.internalValue;
  }

  // plain_text_message - computed: true, optional: true, required: false
  private _plainTextMessage = new LexBotBotLocalesSlotTypesSlotTypeValuesSampleValueOutputReference(this, "plain_text_message");
  public get plainTextMessage() {
    return this._plainTextMessage;
  }
  public putPlainTextMessage(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsPlainTextMessage) {
    this._plainTextMessage.internalValue = value;
  }
  public resetPlainTextMessage() {
    this._plainTextMessage.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get plainTextMessageInput(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable | undefined {
    return this._plainTextMessage.internalValue;
  }

  // ssml_message - computed: true, optional: true, required: false
  private _ssmlMessage = new LexBotBotLocalesSlotTypesSlotTypeValuesSampleValueOutputReference(this, "ssml_message");
  public get ssmlMessage() {
    return this._ssmlMessage;
  }
  public putSsmlMessage(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsSsmlMessage) {
    this._ssmlMessage.internalValue = value;
  }
  public resetSsmlMessage() {
    this._ssmlMessage.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ssmlMessageInput(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable | undefined {
    return this._ssmlMessage.internalValue;
  }
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariations[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsOutputReference {
    return new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    message: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct!.message),
    variations: cdktn.listMapper(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform, false)(struct!.variations),
  }
}


export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    message: {
      value: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct!.message),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessage",
    },
    variations: {
      value: cdktn.listMapperHcl(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform, false)(struct!.variations),
      isBlock: true,
      type: "list",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStruct | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._message?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.message = this._message?.internalValue;
    }
    if (this._variations?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.variations = this._variations?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStruct | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._message.internalValue = undefined;
      this._variations.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._message.internalValue = value.message;
      this._variations.internalValue = value.variations;
    }
  }

  // message - computed: true, optional: true, required: false
  private _message = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageOutputReference(this, "message");
  public get message() {
    return this._message;
  }
  public putMessage(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessage) {
    this._message.internalValue = value;
  }
  public resetMessage() {
    this._message.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageInput() {
    return this._message.internalValue;
  }

  // variations - computed: true, optional: true, required: false
  private _variations = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsList(this, "variations", false);
  public get variations() {
    return this._variations;
  }
  public putVariations(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariations[] | cdktn.IResolvable) {
    this._variations.internalValue = value;
  }
  public resetVariations() {
    this._variations.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get variationsInput() {
    return this._variations.internalValue;
  }
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStruct[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructOutputReference {
    return new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesIntentsIntentClosingSettingClosingResponse {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStruct[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_interrupt: cdktn.booleanToTerraform(struct!.allowInterrupt),
    message_groups_list: cdktn.listMapper(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform, false)(struct!.messageGroupsList),
  }
}


export function lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_interrupt: {
      value: cdktn.booleanToHclTerraform(struct!.allowInterrupt),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    message_groups_list: {
      value: cdktn.listMapperHcl(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform, false)(struct!.messageGroupsList),
      isBlock: true,
      type: "list",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentClosingSettingClosingResponseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentClosingSettingClosingResponse | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowInterrupt !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowInterrupt = this._allowInterrupt;
    }
    if (this._messageGroupsList?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.messageGroupsList = this._messageGroupsList?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponse | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowInterrupt = undefined;
      this._messageGroupsList.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowInterrupt = value.allowInterrupt;
      this._messageGroupsList.internalValue = value.messageGroupsList;
    }
  }

  // allow_interrupt - computed: true, optional: true, required: false
  private _allowInterrupt?: boolean | cdktn.IResolvable; 
  public get allowInterrupt() {
    return this.getBooleanAttribute('allow_interrupt');
  }
  public set allowInterrupt(value: boolean | cdktn.IResolvable) {
    this._allowInterrupt = value;
  }
  public resetAllowInterrupt() {
    this._allowInterrupt = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowInterruptInput() {
    return this._allowInterrupt;
  }

  // message_groups_list - computed: true, optional: true, required: false
  private _messageGroupsList = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList(this, "message_groups_list", false);
  public get messageGroupsList() {
    return this._messageGroupsList;
  }
  public putMessageGroupsList(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStruct[] | cdktn.IResolvable) {
    this._messageGroupsList.internalValue = value;
  }
  public resetMessageGroupsList() {
    this._messageGroupsList.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageGroupsListInput() {
    return this._messageGroupsList.internalValue;
  }
}
export interface LexBotBotLocalesIntentsIntentClosingSetting {
  /**
  * A list of message groups that Amazon Lex uses to respond the user input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#closing_response LexBot#closing_response}
  */
  readonly closingResponse?: LexBotBotLocalesIntentsIntentClosingSettingClosingResponse;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#is_active LexBot#is_active}
  */
  readonly isActive?: boolean | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsIntentClosingSettingToTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSetting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    closing_response: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct!.closingResponse),
    is_active: cdktn.booleanToTerraform(struct!.isActive),
  }
}


export function lexBotBotLocalesIntentsIntentClosingSettingToHclTerraform(struct?: LexBotBotLocalesIntentsIntentClosingSetting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    closing_response: {
      value: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct!.closingResponse),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponse",
    },
    is_active: {
      value: cdktn.booleanToHclTerraform(struct!.isActive),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentClosingSettingOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentClosingSetting | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._closingResponse?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.closingResponse = this._closingResponse?.internalValue;
    }
    if (this._isActive !== undefined) {
      hasAnyValues = true;
      internalValueResult.isActive = this._isActive;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentClosingSetting | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._closingResponse.internalValue = undefined;
      this._isActive = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._closingResponse.internalValue = value.closingResponse;
      this._isActive = value.isActive;
    }
  }

  // closing_response - computed: true, optional: true, required: false
  private _closingResponse = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseOutputReference(this, "closing_response");
  public get closingResponse() {
    return this._closingResponse;
  }
  public putClosingResponse(value: LexBotBotLocalesIntentsIntentClosingSettingClosingResponse) {
    this._closingResponse.internalValue = value;
  }
  public resetClosingResponse() {
    this._closingResponse.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get closingResponseInput() {
    return this._closingResponse.internalValue;
  }

  // is_active - computed: true, optional: true, required: false
  private _isActive?: boolean | cdktn.IResolvable; 
  public get isActive() {
    return this.getBooleanAttribute('is_active');
  }
  public set isActive(value: boolean | cdktn.IResolvable) {
    this._isActive = value;
  }
  public resetIsActive() {
    this._isActive = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isActiveInput() {
    return this._isActive;
  }
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponse {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseMessageGroupsListStruct[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponseToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes {
  /**
  * Indicates whether audio input is allowed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_audio_input LexBot#allow_audio_input}
  */
  readonly allowAudioInput?: boolean | cdktn.IResolvable;
  /**
  * Indicates whether DTMF input is allowed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_dtmf_input LexBot#allow_dtmf_input}
  */
  readonly allowDtmfInput?: boolean | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_audio_input: cdktn.booleanToTerraform(struct!.allowAudioInput),
    allow_dtmf_input: cdktn.booleanToTerraform(struct!.allowDtmfInput),
  }
}


export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_audio_input: {
      value: cdktn.booleanToHclTerraform(struct!.allowAudioInput),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    allow_dtmf_input: {
      value: cdktn.booleanToHclTerraform(struct!.allowDtmfInput),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowAudioInput !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowAudioInput = this._allowAudioInput;
    }
    if (this._allowDtmfInput !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowDtmfInput = this._allowDtmfInput;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowAudioInput = undefined;
      this._allowDtmfInput = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowAudioInput = value.allowAudioInput;
      this._allowDtmfInput = value.allowDtmfInput;
    }
  }

  // allow_audio_input - computed: true, optional: true, required: false
  private _allowAudioInput?: boolean | cdktn.IResolvable; 
  public get allowAudioInput() {
    return this.getBooleanAttribute('allow_audio_input');
  }
  public set allowAudioInput(value: boolean | cdktn.IResolvable) {
    this._allowAudioInput = value;
  }
  public resetAllowAudioInput() {
    this._allowAudioInput = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowAudioInputInput() {
    return this._allowAudioInput;
  }

  // allow_dtmf_input - computed: true, optional: true, required: false
  private _allowDtmfInput?: boolean | cdktn.IResolvable; 
  public get allowDtmfInput() {
    return this.getBooleanAttribute('allow_dtmf_input');
  }
  public set allowDtmfInput(value: boolean | cdktn.IResolvable) {
    this._allowDtmfInput = value;
  }
  public resetAllowDtmfInput() {
    this._allowDtmfInput = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowDtmfInputInput() {
    return this._allowDtmfInput;
  }
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification {
  /**
  * Time for which a bot waits after the customer stops speaking to assume the utterance is finished.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#end_timeout_ms LexBot#end_timeout_ms}
  */
  readonly endTimeoutMs?: number;
  /**
  * Time for how long Amazon Lex waits before speech input is truncated and the speech is returned to application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#max_length_ms LexBot#max_length_ms}
  */
  readonly maxLengthMs?: number;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    end_timeout_ms: cdktn.numberToTerraform(struct!.endTimeoutMs),
    max_length_ms: cdktn.numberToTerraform(struct!.maxLengthMs),
  }
}


export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    end_timeout_ms: {
      value: cdktn.numberToHclTerraform(struct!.endTimeoutMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    max_length_ms: {
      value: cdktn.numberToHclTerraform(struct!.maxLengthMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._endTimeoutMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.endTimeoutMs = this._endTimeoutMs;
    }
    if (this._maxLengthMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxLengthMs = this._maxLengthMs;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._endTimeoutMs = undefined;
      this._maxLengthMs = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._endTimeoutMs = value.endTimeoutMs;
      this._maxLengthMs = value.maxLengthMs;
    }
  }

  // end_timeout_ms - computed: true, optional: true, required: false
  private _endTimeoutMs?: number; 
  public get endTimeoutMs() {
    return this.getNumberAttribute('end_timeout_ms');
  }
  public set endTimeoutMs(value: number) {
    this._endTimeoutMs = value;
  }
  public resetEndTimeoutMs() {
    this._endTimeoutMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endTimeoutMsInput() {
    return this._endTimeoutMs;
  }

  // max_length_ms - computed: true, optional: true, required: false
  private _maxLengthMs?: number; 
  public get maxLengthMs() {
    return this.getNumberAttribute('max_length_ms');
  }
  public set maxLengthMs(value: number) {
    this._maxLengthMs = value;
  }
  public resetMaxLengthMs() {
    this._maxLengthMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxLengthMsInput() {
    return this._maxLengthMs;
  }
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification {
  /**
  * The DTMF character that clears the accumulated DTMF digits and immediately ends the input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#deletion_character LexBot#deletion_character}
  */
  readonly deletionCharacter?: string;
  /**
  * The DTMF character that immediately ends input. If the user does not press this character, the input ends after the end timeout.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#end_character LexBot#end_character}
  */
  readonly endCharacter?: string;
  /**
  * How long the bot should wait after the last DTMF character input before assuming that the input has concluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#end_timeout_ms LexBot#end_timeout_ms}
  */
  readonly endTimeoutMs?: number;
  /**
  * The maximum number of DTMF digits allowed in an utterance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#max_length LexBot#max_length}
  */
  readonly maxLength?: number;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    deletion_character: cdktn.stringToTerraform(struct!.deletionCharacter),
    end_character: cdktn.stringToTerraform(struct!.endCharacter),
    end_timeout_ms: cdktn.numberToTerraform(struct!.endTimeoutMs),
    max_length: cdktn.numberToTerraform(struct!.maxLength),
  }
}


export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    deletion_character: {
      value: cdktn.stringToHclTerraform(struct!.deletionCharacter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    end_character: {
      value: cdktn.stringToHclTerraform(struct!.endCharacter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    end_timeout_ms: {
      value: cdktn.numberToHclTerraform(struct!.endTimeoutMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    max_length: {
      value: cdktn.numberToHclTerraform(struct!.maxLength),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._deletionCharacter !== undefined) {
      hasAnyValues = true;
      internalValueResult.deletionCharacter = this._deletionCharacter;
    }
    if (this._endCharacter !== undefined) {
      hasAnyValues = true;
      internalValueResult.endCharacter = this._endCharacter;
    }
    if (this._endTimeoutMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.endTimeoutMs = this._endTimeoutMs;
    }
    if (this._maxLength !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxLength = this._maxLength;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._deletionCharacter = undefined;
      this._endCharacter = undefined;
      this._endTimeoutMs = undefined;
      this._maxLength = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._deletionCharacter = value.deletionCharacter;
      this._endCharacter = value.endCharacter;
      this._endTimeoutMs = value.endTimeoutMs;
      this._maxLength = value.maxLength;
    }
  }

  // deletion_character - computed: true, optional: true, required: false
  private _deletionCharacter?: string; 
  public get deletionCharacter() {
    return this.getStringAttribute('deletion_character');
  }
  public set deletionCharacter(value: string) {
    this._deletionCharacter = value;
  }
  public resetDeletionCharacter() {
    this._deletionCharacter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deletionCharacterInput() {
    return this._deletionCharacter;
  }

  // end_character - computed: true, optional: true, required: false
  private _endCharacter?: string; 
  public get endCharacter() {
    return this.getStringAttribute('end_character');
  }
  public set endCharacter(value: string) {
    this._endCharacter = value;
  }
  public resetEndCharacter() {
    this._endCharacter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endCharacterInput() {
    return this._endCharacter;
  }

  // end_timeout_ms - computed: true, optional: true, required: false
  private _endTimeoutMs?: number; 
  public get endTimeoutMs() {
    return this.getNumberAttribute('end_timeout_ms');
  }
  public set endTimeoutMs(value: number) {
    this._endTimeoutMs = value;
  }
  public resetEndTimeoutMs() {
    this._endTimeoutMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endTimeoutMsInput() {
    return this._endTimeoutMs;
  }

  // max_length - computed: true, optional: true, required: false
  private _maxLength?: number; 
  public get maxLength() {
    return this.getNumberAttribute('max_length');
  }
  public set maxLength(value: number) {
    this._maxLength = value;
  }
  public resetMaxLength() {
    this._maxLength = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxLengthInput() {
    return this._maxLength;
  }
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification {
  /**
  * Specifies the audio input specifications.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#audio_specification LexBot#audio_specification}
  */
  readonly audioSpecification?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification;
  /**
  * Specifies the settings on DTMF input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#dtmf_specification LexBot#dtmf_specification}
  */
  readonly dtmfSpecification?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification;
  /**
  * Time for which a bot waits before assuming that the customer isn't going to speak or press a key. This timeout is shared between Audio and DTMF inputs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#start_timeout_ms LexBot#start_timeout_ms}
  */
  readonly startTimeoutMs?: number;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    audio_specification: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationToTerraform(struct!.audioSpecification),
    dtmf_specification: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationToTerraform(struct!.dtmfSpecification),
    start_timeout_ms: cdktn.numberToTerraform(struct!.startTimeoutMs),
  }
}


export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    audio_specification: {
      value: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationToHclTerraform(struct!.audioSpecification),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification",
    },
    dtmf_specification: {
      value: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationToHclTerraform(struct!.dtmfSpecification),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification",
    },
    start_timeout_ms: {
      value: cdktn.numberToHclTerraform(struct!.startTimeoutMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._audioSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.audioSpecification = this._audioSpecification?.internalValue;
    }
    if (this._dtmfSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dtmfSpecification = this._dtmfSpecification?.internalValue;
    }
    if (this._startTimeoutMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.startTimeoutMs = this._startTimeoutMs;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._audioSpecification.internalValue = undefined;
      this._dtmfSpecification.internalValue = undefined;
      this._startTimeoutMs = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._audioSpecification.internalValue = value.audioSpecification;
      this._dtmfSpecification.internalValue = value.dtmfSpecification;
      this._startTimeoutMs = value.startTimeoutMs;
    }
  }

  // audio_specification - computed: true, optional: true, required: false
  private _audioSpecification = new LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationOutputReference(this, "audio_specification");
  public get audioSpecification() {
    return this._audioSpecification;
  }
  public putAudioSpecification(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification) {
    this._audioSpecification.internalValue = value;
  }
  public resetAudioSpecification() {
    this._audioSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get audioSpecificationInput() {
    return this._audioSpecification.internalValue;
  }

  // dtmf_specification - computed: true, optional: true, required: false
  private _dtmfSpecification = new LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationOutputReference(this, "dtmf_specification");
  public get dtmfSpecification() {
    return this._dtmfSpecification;
  }
  public putDtmfSpecification(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification) {
    this._dtmfSpecification.internalValue = value;
  }
  public resetDtmfSpecification() {
    this._dtmfSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dtmfSpecificationInput() {
    return this._dtmfSpecification.internalValue;
  }

  // start_timeout_ms - computed: true, optional: true, required: false
  private _startTimeoutMs?: number; 
  public get startTimeoutMs() {
    return this.getNumberAttribute('start_timeout_ms');
  }
  public set startTimeoutMs(value: number) {
    this._startTimeoutMs = value;
  }
  public resetStartTimeoutMs() {
    this._startTimeoutMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get startTimeoutMsInput() {
    return this._startTimeoutMs;
  }
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification {
  /**
  * Time for which a bot waits before re-prompting a customer for text input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#start_timeout_ms LexBot#start_timeout_ms}
  */
  readonly startTimeoutMs?: number;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    start_timeout_ms: cdktn.numberToTerraform(struct!.startTimeoutMs),
  }
}


export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    start_timeout_ms: {
      value: cdktn.numberToHclTerraform(struct!.startTimeoutMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._startTimeoutMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.startTimeoutMs = this._startTimeoutMs;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._startTimeoutMs = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._startTimeoutMs = value.startTimeoutMs;
    }
  }

  // start_timeout_ms - computed: true, optional: true, required: false
  private _startTimeoutMs?: number; 
  public get startTimeoutMs() {
    return this.getNumberAttribute('start_timeout_ms');
  }
  public set startTimeoutMs(value: number) {
    this._startTimeoutMs = value;
  }
  public resetStartTimeoutMs() {
    this._startTimeoutMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get startTimeoutMsInput() {
    return this._startTimeoutMs;
  }
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecification {
  /**
  * Indicates whether the user can interrupt a speech prompt attempt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * Specifies the allowed input types.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allowed_input_types LexBot#allowed_input_types}
  */
  readonly allowedInputTypes?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes;
  /**
  * Specifies the audio and DTMF input specification.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#audio_and_dtmf_input_specification LexBot#audio_and_dtmf_input_specification}
  */
  readonly audioAndDtmfInputSpecification?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification;
  /**
  * Specifies the text input specifications.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text_input_specification LexBot#text_input_specification}
  */
  readonly textInputSpecification?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_interrupt: cdktn.booleanToTerraform(struct!.allowInterrupt),
    allowed_input_types: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesToTerraform(struct!.allowedInputTypes),
    audio_and_dtmf_input_specification: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationToTerraform(struct!.audioAndDtmfInputSpecification),
    text_input_specification: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationToTerraform(struct!.textInputSpecification),
  }
}


export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_interrupt: {
      value: cdktn.booleanToHclTerraform(struct!.allowInterrupt),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    allowed_input_types: {
      value: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesToHclTerraform(struct!.allowedInputTypes),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes",
    },
    audio_and_dtmf_input_specification: {
      value: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationToHclTerraform(struct!.audioAndDtmfInputSpecification),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification",
    },
    text_input_specification: {
      value: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationToHclTerraform(struct!.textInputSpecification),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectKey the key of this item in the map
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectKey: string) {
    super(terraformResource, terraformAttribute, false, complexObjectKey);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowInterrupt !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowInterrupt = this._allowInterrupt;
    }
    if (this._allowedInputTypes?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedInputTypes = this._allowedInputTypes?.internalValue;
    }
    if (this._audioAndDtmfInputSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.audioAndDtmfInputSpecification = this._audioAndDtmfInputSpecification?.internalValue;
    }
    if (this._textInputSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.textInputSpecification = this._textInputSpecification?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowInterrupt = undefined;
      this._allowedInputTypes.internalValue = undefined;
      this._audioAndDtmfInputSpecification.internalValue = undefined;
      this._textInputSpecification.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowInterrupt = value.allowInterrupt;
      this._allowedInputTypes.internalValue = value.allowedInputTypes;
      this._audioAndDtmfInputSpecification.internalValue = value.audioAndDtmfInputSpecification;
      this._textInputSpecification.internalValue = value.textInputSpecification;
    }
  }

  // allow_interrupt - computed: true, optional: true, required: false
  private _allowInterrupt?: boolean | cdktn.IResolvable; 
  public get allowInterrupt() {
    return this.getBooleanAttribute('allow_interrupt');
  }
  public set allowInterrupt(value: boolean | cdktn.IResolvable) {
    this._allowInterrupt = value;
  }
  public resetAllowInterrupt() {
    this._allowInterrupt = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowInterruptInput() {
    return this._allowInterrupt;
  }

  // allowed_input_types - computed: true, optional: true, required: false
  private _allowedInputTypes = new LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesOutputReference(this, "allowed_input_types");
  public get allowedInputTypes() {
    return this._allowedInputTypes;
  }
  public putAllowedInputTypes(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes) {
    this._allowedInputTypes.internalValue = value;
  }
  public resetAllowedInputTypes() {
    this._allowedInputTypes.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedInputTypesInput() {
    return this._allowedInputTypes.internalValue;
  }

  // audio_and_dtmf_input_specification - computed: true, optional: true, required: false
  private _audioAndDtmfInputSpecification = new LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationOutputReference(this, "audio_and_dtmf_input_specification");
  public get audioAndDtmfInputSpecification() {
    return this._audioAndDtmfInputSpecification;
  }
  public putAudioAndDtmfInputSpecification(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification) {
    this._audioAndDtmfInputSpecification.internalValue = value;
  }
  public resetAudioAndDtmfInputSpecification() {
    this._audioAndDtmfInputSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get audioAndDtmfInputSpecificationInput() {
    return this._audioAndDtmfInputSpecification.internalValue;
  }

  // text_input_specification - computed: true, optional: true, required: false
  private _textInputSpecification = new LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationOutputReference(this, "text_input_specification");
  public get textInputSpecification() {
    return this._textInputSpecification;
  }
  public putTextInputSpecification(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification) {
    this._textInputSpecification.internalValue = value;
  }
  public resetTextInputSpecification() {
    this._textInputSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get textInputSpecificationInput() {
    return this._textInputSpecification.internalValue;
  }
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationMap extends cdktn.ComplexMap {
  public internalValue? : { [key: string]: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecification } | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute);
  }

  /**
  * @param key the key of the item to return
  */
  public get(key: string): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationOutputReference {
    return new LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationOutputReference(this.terraformResource, this.terraformAttribute, key);
  }
}
export interface LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecification {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * The maximum number of times the bot tries to elicit a resonse from the user using this prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#max_retries LexBot#max_retries}
  */
  readonly maxRetries?: number;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListStruct[] | cdktn.IResolvable;
  /**
  * Indicates how a message is selected from a message group among retries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_selection_strategy LexBot#message_selection_strategy}
  */
  readonly messageSelectionStrategy?: string;
  /**
  * Specifies the advanced settings on each attempt of the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#prompt_attempts_specification LexBot#prompt_attempts_specification}
  */
  readonly promptAttemptsSpecification?: { [key: string]: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecification } | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_interrupt: cdktn.booleanToTerraform(struct!.allowInterrupt),
    max_retries: cdktn.numberToTerraform(struct!.maxRetries),
    message_groups_list: cdktn.listMapper(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform, false)(struct!.messageGroupsList),
    message_selection_strategy: cdktn.stringToTerraform(struct!.messageSelectionStrategy),
    prompt_attempts_specification: cdktn.hashMapper(lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationToTerraform)(struct!.promptAttemptsSpecification),
  }
}


export function lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_interrupt: {
      value: cdktn.booleanToHclTerraform(struct!.allowInterrupt),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    max_retries: {
      value: cdktn.numberToHclTerraform(struct!.maxRetries),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    message_groups_list: {
      value: cdktn.listMapperHcl(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform, false)(struct!.messageGroupsList),
      isBlock: true,
      type: "list",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList",
    },
    message_selection_strategy: {
      value: cdktn.stringToHclTerraform(struct!.messageSelectionStrategy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    prompt_attempts_specification: {
      value: cdktn.hashMapperHcl(lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationToHclTerraform)(struct!.promptAttemptsSpecification),
      isBlock: true,
      type: "map",
      storageClassType: "LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationMap",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowInterrupt !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowInterrupt = this._allowInterrupt;
    }
    if (this._maxRetries !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxRetries = this._maxRetries;
    }
    if (this._messageGroupsList?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.messageGroupsList = this._messageGroupsList?.internalValue;
    }
    if (this._messageSelectionStrategy !== undefined) {
      hasAnyValues = true;
      internalValueResult.messageSelectionStrategy = this._messageSelectionStrategy;
    }
    if (this._promptAttemptsSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.promptAttemptsSpecification = this._promptAttemptsSpecification?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowInterrupt = undefined;
      this._maxRetries = undefined;
      this._messageGroupsList.internalValue = undefined;
      this._messageSelectionStrategy = undefined;
      this._promptAttemptsSpecification.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowInterrupt = value.allowInterrupt;
      this._maxRetries = value.maxRetries;
      this._messageGroupsList.internalValue = value.messageGroupsList;
      this._messageSelectionStrategy = value.messageSelectionStrategy;
      this._promptAttemptsSpecification.internalValue = value.promptAttemptsSpecification;
    }
  }

  // allow_interrupt - computed: true, optional: true, required: false
  private _allowInterrupt?: boolean | cdktn.IResolvable; 
  public get allowInterrupt() {
    return this.getBooleanAttribute('allow_interrupt');
  }
  public set allowInterrupt(value: boolean | cdktn.IResolvable) {
    this._allowInterrupt = value;
  }
  public resetAllowInterrupt() {
    this._allowInterrupt = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowInterruptInput() {
    return this._allowInterrupt;
  }

  // max_retries - computed: true, optional: true, required: false
  private _maxRetries?: number; 
  public get maxRetries() {
    return this.getNumberAttribute('max_retries');
  }
  public set maxRetries(value: number) {
    this._maxRetries = value;
  }
  public resetMaxRetries() {
    this._maxRetries = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxRetriesInput() {
    return this._maxRetries;
  }

  // message_groups_list - computed: true, optional: true, required: false
  private _messageGroupsList = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList(this, "message_groups_list", false);
  public get messageGroupsList() {
    return this._messageGroupsList;
  }
  public putMessageGroupsList(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListStruct[] | cdktn.IResolvable) {
    this._messageGroupsList.internalValue = value;
  }
  public resetMessageGroupsList() {
    this._messageGroupsList.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageGroupsListInput(): LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationMessageGroupsListStruct[] | cdktn.IResolvable | undefined {
    return this._messageGroupsList.internalValue;
  }

  // message_selection_strategy - computed: true, optional: true, required: false
  private _messageSelectionStrategy?: string; 
  public get messageSelectionStrategy() {
    return this.getStringAttribute('message_selection_strategy');
  }
  public set messageSelectionStrategy(value: string) {
    this._messageSelectionStrategy = value;
  }
  public resetMessageSelectionStrategy() {
    this._messageSelectionStrategy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageSelectionStrategyInput() {
    return this._messageSelectionStrategy;
  }

  // prompt_attempts_specification - computed: true, optional: true, required: false
  private _promptAttemptsSpecification = new LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationMap(this, "prompt_attempts_specification");
  public get promptAttemptsSpecification() {
    return this._promptAttemptsSpecification;
  }
  public putPromptAttemptsSpecification(value: { [key: string]: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecification } | cdktn.IResolvable) {
    this._promptAttemptsSpecification.internalValue = value;
  }
  public resetPromptAttemptsSpecification() {
    this._promptAttemptsSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get promptAttemptsSpecificationInput() {
    return this._promptAttemptsSpecification.internalValue;
  }
}
export interface LexBotBotLocalesIntentsIntentConfirmationSetting {
  /**
  * A list of message groups that Amazon Lex uses to respond the user input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#declination_response LexBot#declination_response}
  */
  readonly declinationResponse?: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponse;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#is_active LexBot#is_active}
  */
  readonly isActive?: boolean | cdktn.IResolvable;
  /**
  * Prompts the user to confirm the intent.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#prompt_specification LexBot#prompt_specification}
  */
  readonly promptSpecification?: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecification;
}

export function lexBotBotLocalesIntentsIntentConfirmationSettingToTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSetting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    declination_response: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct!.declinationResponse),
    is_active: cdktn.booleanToTerraform(struct!.isActive),
    prompt_specification: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationToTerraform(struct!.promptSpecification),
  }
}


export function lexBotBotLocalesIntentsIntentConfirmationSettingToHclTerraform(struct?: LexBotBotLocalesIntentsIntentConfirmationSetting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    declination_response: {
      value: lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct!.declinationResponse),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponse",
    },
    is_active: {
      value: cdktn.booleanToHclTerraform(struct!.isActive),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    prompt_specification: {
      value: lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationToHclTerraform(struct!.promptSpecification),
      isBlock: true,
      type: "struct",
      storageClassType: "LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecification",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsIntentConfirmationSettingOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsIntentConfirmationSetting | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._declinationResponse?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.declinationResponse = this._declinationResponse?.internalValue;
    }
    if (this._isActive !== undefined) {
      hasAnyValues = true;
      internalValueResult.isActive = this._isActive;
    }
    if (this._promptSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.promptSpecification = this._promptSpecification?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsIntentConfirmationSetting | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._declinationResponse.internalValue = undefined;
      this._isActive = undefined;
      this._promptSpecification.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._declinationResponse.internalValue = value.declinationResponse;
      this._isActive = value.isActive;
      this._promptSpecification.internalValue = value.promptSpecification;
    }
  }

  // declination_response - computed: true, optional: true, required: false
  private _declinationResponse = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseOutputReference(this, "declination_response");
  public get declinationResponse() {
    return this._declinationResponse;
  }
  public putDeclinationResponse(value: LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponse) {
    this._declinationResponse.internalValue = value;
  }
  public resetDeclinationResponse() {
    this._declinationResponse.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get declinationResponseInput(): LexBotBotLocalesIntentsIntentConfirmationSettingDeclinationResponse | cdktn.IResolvable | undefined {
    return this._declinationResponse.internalValue;
  }

  // is_active - computed: true, optional: true, required: false
  private _isActive?: boolean | cdktn.IResolvable; 
  public get isActive() {
    return this.getBooleanAttribute('is_active');
  }
  public set isActive(value: boolean | cdktn.IResolvable) {
    this._isActive = value;
  }
  public resetIsActive() {
    this._isActive = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isActiveInput() {
    return this._isActive;
  }

  // prompt_specification - computed: true, optional: true, required: false
  private _promptSpecification = new LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationOutputReference(this, "prompt_specification");
  public get promptSpecification() {
    return this._promptSpecification;
  }
  public putPromptSpecification(value: LexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecification) {
    this._promptSpecification.internalValue = value;
  }
  public resetPromptSpecification() {
    this._promptSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get promptSpecificationInput() {
    return this._promptSpecification.internalValue;
  }
}
export interface LexBotBotLocalesIntentsKendraConfiguration {
  /**
  * The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#kendra_index LexBot#kendra_index}
  */
  readonly kendraIndex?: string;
  /**
  * A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#query_filter_string LexBot#query_filter_string}
  */
  readonly queryFilterString?: string;
  /**
  * Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#query_filter_string_enabled LexBot#query_filter_string_enabled}
  */
  readonly queryFilterStringEnabled?: boolean | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsKendraConfigurationToTerraform(struct?: LexBotBotLocalesIntentsKendraConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    kendra_index: cdktn.stringToTerraform(struct!.kendraIndex),
    query_filter_string: cdktn.stringToTerraform(struct!.queryFilterString),
    query_filter_string_enabled: cdktn.booleanToTerraform(struct!.queryFilterStringEnabled),
  }
}


export function lexBotBotLocalesIntentsKendraConfigurationToHclTerraform(struct?: LexBotBotLocalesIntentsKendraConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    kendra_index: {
      value: cdktn.stringToHclTerraform(struct!.kendraIndex),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    query_filter_string: {
      value: cdktn.stringToHclTerraform(struct!.queryFilterString),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    query_filter_string_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.queryFilterStringEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsKendraConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsKendraConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._kendraIndex !== undefined) {
      hasAnyValues = true;
      internalValueResult.kendraIndex = this._kendraIndex;
    }
    if (this._queryFilterString !== undefined) {
      hasAnyValues = true;
      internalValueResult.queryFilterString = this._queryFilterString;
    }
    if (this._queryFilterStringEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.queryFilterStringEnabled = this._queryFilterStringEnabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsKendraConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._kendraIndex = undefined;
      this._queryFilterString = undefined;
      this._queryFilterStringEnabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._kendraIndex = value.kendraIndex;
      this._queryFilterString = value.queryFilterString;
      this._queryFilterStringEnabled = value.queryFilterStringEnabled;
    }
  }

  // kendra_index - computed: true, optional: true, required: false
  private _kendraIndex?: string; 
  public get kendraIndex() {
    return this.getStringAttribute('kendra_index');
  }
  public set kendraIndex(value: string) {
    this._kendraIndex = value;
  }
  public resetKendraIndex() {
    this._kendraIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kendraIndexInput() {
    return this._kendraIndex;
  }

  // query_filter_string - computed: true, optional: true, required: false
  private _queryFilterString?: string; 
  public get queryFilterString() {
    return this.getStringAttribute('query_filter_string');
  }
  public set queryFilterString(value: string) {
    this._queryFilterString = value;
  }
  public resetQueryFilterString() {
    this._queryFilterString = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryFilterStringInput() {
    return this._queryFilterString;
  }

  // query_filter_string_enabled - computed: true, optional: true, required: false
  private _queryFilterStringEnabled?: boolean | cdktn.IResolvable; 
  public get queryFilterStringEnabled() {
    return this.getBooleanAttribute('query_filter_string_enabled');
  }
  public set queryFilterStringEnabled(value: boolean | cdktn.IResolvable) {
    this._queryFilterStringEnabled = value;
  }
  public resetQueryFilterStringEnabled() {
    this._queryFilterStringEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryFilterStringEnabledInput() {
    return this._queryFilterStringEnabled;
  }
}
export interface LexBotBotLocalesIntentsOutputContexts {
  /**
  * Unique name for a resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#name LexBot#name}
  */
  readonly name?: string;
  /**
  * The amount of time, in seconds, that the output context should remain active.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#time_to_live_in_seconds LexBot#time_to_live_in_seconds}
  */
  readonly timeToLiveInSeconds?: number;
  /**
  * The number of conversation turns that the output context should remain active.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#turns_to_live LexBot#turns_to_live}
  */
  readonly turnsToLive?: number;
}

export function lexBotBotLocalesIntentsOutputContextsToTerraform(struct?: LexBotBotLocalesIntentsOutputContexts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    time_to_live_in_seconds: cdktn.numberToTerraform(struct!.timeToLiveInSeconds),
    turns_to_live: cdktn.numberToTerraform(struct!.turnsToLive),
  }
}


export function lexBotBotLocalesIntentsOutputContextsToHclTerraform(struct?: LexBotBotLocalesIntentsOutputContexts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    time_to_live_in_seconds: {
      value: cdktn.numberToHclTerraform(struct!.timeToLiveInSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    turns_to_live: {
      value: cdktn.numberToHclTerraform(struct!.turnsToLive),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsOutputContextsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesIntentsOutputContexts | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._timeToLiveInSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeToLiveInSeconds = this._timeToLiveInSeconds;
    }
    if (this._turnsToLive !== undefined) {
      hasAnyValues = true;
      internalValueResult.turnsToLive = this._turnsToLive;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsOutputContexts | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._timeToLiveInSeconds = undefined;
      this._turnsToLive = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._timeToLiveInSeconds = value.timeToLiveInSeconds;
      this._turnsToLive = value.turnsToLive;
    }
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // time_to_live_in_seconds - computed: true, optional: true, required: false
  private _timeToLiveInSeconds?: number; 
  public get timeToLiveInSeconds() {
    return this.getNumberAttribute('time_to_live_in_seconds');
  }
  public set timeToLiveInSeconds(value: number) {
    this._timeToLiveInSeconds = value;
  }
  public resetTimeToLiveInSeconds() {
    this._timeToLiveInSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeToLiveInSecondsInput() {
    return this._timeToLiveInSeconds;
  }

  // turns_to_live - computed: true, optional: true, required: false
  private _turnsToLive?: number; 
  public get turnsToLive() {
    return this.getNumberAttribute('turns_to_live');
  }
  public set turnsToLive(value: number) {
    this._turnsToLive = value;
  }
  public resetTurnsToLive() {
    this._turnsToLive = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get turnsToLiveInput() {
    return this._turnsToLive;
  }
}

export class LexBotBotLocalesIntentsOutputContextsList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesIntentsOutputContexts[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesIntentsOutputContextsOutputReference {
    return new LexBotBotLocalesIntentsOutputContextsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesIntentsSampleUtterances {
  /**
  * The sample utterance that Amazon Lex uses to build its machine-learning model to recognize intents/slots.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#utterance LexBot#utterance}
  */
  readonly utterance?: string;
}

export function lexBotBotLocalesIntentsSampleUtterancesToTerraform(struct?: LexBotBotLocalesIntentsSampleUtterances | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    utterance: cdktn.stringToTerraform(struct!.utterance),
  }
}


export function lexBotBotLocalesIntentsSampleUtterancesToHclTerraform(struct?: LexBotBotLocalesIntentsSampleUtterances | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    utterance: {
      value: cdktn.stringToHclTerraform(struct!.utterance),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsSampleUtterancesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesIntentsSampleUtterances | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._utterance !== undefined) {
      hasAnyValues = true;
      internalValueResult.utterance = this._utterance;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsSampleUtterances | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._utterance = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._utterance = value.utterance;
    }
  }

  // utterance - computed: true, optional: true, required: false
  private _utterance?: string; 
  public get utterance() {
    return this.getStringAttribute('utterance');
  }
  public set utterance(value: string) {
    this._utterance = value;
  }
  public resetUtterance() {
    this._utterance = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get utteranceInput() {
    return this._utterance;
  }
}

export class LexBotBotLocalesIntentsSampleUtterancesList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesIntentsSampleUtterances[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesIntentsSampleUtterancesOutputReference {
    return new LexBotBotLocalesIntentsSampleUtterancesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesIntentsSlotPriorities {
  /**
  * The priority that a slot should be elicited.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#priority LexBot#priority}
  */
  readonly priority?: number;
  /**
  * The name of the slot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#slot_name LexBot#slot_name}
  */
  readonly slotName?: string;
}

export function lexBotBotLocalesIntentsSlotPrioritiesToTerraform(struct?: LexBotBotLocalesIntentsSlotPriorities | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    priority: cdktn.numberToTerraform(struct!.priority),
    slot_name: cdktn.stringToTerraform(struct!.slotName),
  }
}


export function lexBotBotLocalesIntentsSlotPrioritiesToHclTerraform(struct?: LexBotBotLocalesIntentsSlotPriorities | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    priority: {
      value: cdktn.numberToHclTerraform(struct!.priority),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    slot_name: {
      value: cdktn.stringToHclTerraform(struct!.slotName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsSlotPrioritiesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesIntentsSlotPriorities | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._priority !== undefined) {
      hasAnyValues = true;
      internalValueResult.priority = this._priority;
    }
    if (this._slotName !== undefined) {
      hasAnyValues = true;
      internalValueResult.slotName = this._slotName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsSlotPriorities | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._priority = undefined;
      this._slotName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._priority = value.priority;
      this._slotName = value.slotName;
    }
  }

  // priority - computed: true, optional: true, required: false
  private _priority?: number; 
  public get priority() {
    return this.getNumberAttribute('priority');
  }
  public set priority(value: number) {
    this._priority = value;
  }
  public resetPriority() {
    this._priority = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get priorityInput() {
    return this._priority;
  }

  // slot_name - computed: true, optional: true, required: false
  private _slotName?: string; 
  public get slotName() {
    return this.getStringAttribute('slot_name');
  }
  public set slotName(value: string) {
    this._slotName = value;
  }
  public resetSlotName() {
    this._slotName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get slotNameInput() {
    return this._slotName;
  }
}

export class LexBotBotLocalesIntentsSlotPrioritiesList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesIntentsSlotPriorities[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesIntentsSlotPrioritiesOutputReference {
    return new LexBotBotLocalesIntentsSlotPrioritiesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesIntentsSlotsMultipleValuesSetting {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_multiple_values LexBot#allow_multiple_values}
  */
  readonly allowMultipleValues?: boolean | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsSlotsMultipleValuesSettingToTerraform(struct?: LexBotBotLocalesIntentsSlotsMultipleValuesSetting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_multiple_values: cdktn.booleanToTerraform(struct!.allowMultipleValues),
  }
}


export function lexBotBotLocalesIntentsSlotsMultipleValuesSettingToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsMultipleValuesSetting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_multiple_values: {
      value: cdktn.booleanToHclTerraform(struct!.allowMultipleValues),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsSlotsMultipleValuesSettingOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsSlotsMultipleValuesSetting | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowMultipleValues !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowMultipleValues = this._allowMultipleValues;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsSlotsMultipleValuesSetting | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowMultipleValues = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowMultipleValues = value.allowMultipleValues;
    }
  }

  // allow_multiple_values - computed: true, optional: true, required: false
  private _allowMultipleValues?: boolean | cdktn.IResolvable; 
  public get allowMultipleValues() {
    return this.getBooleanAttribute('allow_multiple_values');
  }
  public set allowMultipleValues(value: boolean | cdktn.IResolvable) {
    this._allowMultipleValues = value;
  }
  public resetAllowMultipleValues() {
    this._allowMultipleValues = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowMultipleValuesInput() {
    return this._allowMultipleValues;
  }
}
export interface LexBotBotLocalesIntentsSlotsObfuscationSetting {
  /**
  * Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#obfuscation_setting_type LexBot#obfuscation_setting_type}
  */
  readonly obfuscationSettingType?: string;
}

export function lexBotBotLocalesIntentsSlotsObfuscationSettingToTerraform(struct?: LexBotBotLocalesIntentsSlotsObfuscationSetting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    obfuscation_setting_type: cdktn.stringToTerraform(struct!.obfuscationSettingType),
  }
}


export function lexBotBotLocalesIntentsSlotsObfuscationSettingToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsObfuscationSetting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    obfuscation_setting_type: {
      value: cdktn.stringToHclTerraform(struct!.obfuscationSettingType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsSlotsObfuscationSettingOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsSlotsObfuscationSetting | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._obfuscationSettingType !== undefined) {
      hasAnyValues = true;
      internalValueResult.obfuscationSettingType = this._obfuscationSettingType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsSlotsObfuscationSetting | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._obfuscationSettingType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._obfuscationSettingType = value.obfuscationSettingType;
    }
  }

  // obfuscation_setting_type - computed: true, optional: true, required: false
  private _obfuscationSettingType?: string; 
  public get obfuscationSettingType() {
    return this.getStringAttribute('obfuscation_setting_type');
  }
  public set obfuscationSettingType(value: string) {
    this._obfuscationSettingType = value;
  }
  public resetObfuscationSettingType() {
    this._obfuscationSettingType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get obfuscationSettingTypeInput() {
    return this._obfuscationSettingType;
  }
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStruct {
  /**
  * The default value to use when a user doesn't provide a value for a slot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#default_value LexBot#default_value}
  */
  readonly defaultValue?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStruct | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    default_value: cdktn.stringToTerraform(struct!.defaultValue),
  }
}


export function lexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStruct | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    default_value: {
      value: cdktn.stringToHclTerraform(struct!.defaultValue),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStruct | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._defaultValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultValue = this._defaultValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStruct | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._defaultValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._defaultValue = value.defaultValue;
    }
  }

  // default_value - computed: true, optional: true, required: false
  private _defaultValue?: string; 
  public get defaultValue() {
    return this.getStringAttribute('default_value');
  }
  public set defaultValue(value: string) {
    this._defaultValue = value;
  }
  public resetDefaultValue() {
    this._defaultValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultValueInput() {
    return this._defaultValue;
  }
}

export class LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructList extends cdktn.ComplexList {
  public internalValue? : LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStruct[] | cdktn.IResolvable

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
  public get(index: number): LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructOutputReference {
    return new LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecification {
  /**
  * A list of slot default values
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#default_value_list LexBot#default_value_list}
  */
  readonly defaultValueList?: LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStruct[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    default_value_list: cdktn.listMapper(lexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructToTerraform, false)(struct!.defaultValueList),
  }
}


export function lexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    default_value_list: {
      value: cdktn.listMapperHcl(lexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructToHclTerraform, false)(struct!.defaultValueList),
      isBlock: true,
      type: "list",
      storageClassType: "LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._defaultValueList?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultValueList = this._defaultValueList?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._defaultValueList.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._defaultValueList.internalValue = value.defaultValueList;
    }
  }

  // default_value_list - computed: true, optional: true, required: false
  private _defaultValueList = new LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStructList(this, "default_value_list", false);
  public get defaultValueList() {
    return this._defaultValueList;
  }
  public putDefaultValueList(value: LexBotBotLocalesIntentsSlotsValueElicitationSettingDefaultValueSpecificationDefaultValueListStruct[] | cdktn.IResolvable) {
    this._defaultValueList.internalValue = value;
  }
  public resetDefaultValueList() {
    this._defaultValueList.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultValueListInput() {
    return this._defaultValueList.internalValue;
  }
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes {
  /**
  * Indicates whether audio input is allowed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_audio_input LexBot#allow_audio_input}
  */
  readonly allowAudioInput?: boolean | cdktn.IResolvable;
  /**
  * Indicates whether DTMF input is allowed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_dtmf_input LexBot#allow_dtmf_input}
  */
  readonly allowDtmfInput?: boolean | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypesToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification {
  /**
  * Time for which a bot waits after the customer stops speaking to assume the utterance is finished.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#end_timeout_ms LexBot#end_timeout_ms}
  */
  readonly endTimeoutMs?: number;
  /**
  * Time for how long Amazon Lex waits before speech input is truncated and the speech is returned to application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#max_length_ms LexBot#max_length_ms}
  */
  readonly maxLengthMs?: number;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecificationToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification {
  /**
  * The DTMF character that clears the accumulated DTMF digits and immediately ends the input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#deletion_character LexBot#deletion_character}
  */
  readonly deletionCharacter?: string;
  /**
  * The DTMF character that immediately ends input. If the user does not press this character, the input ends after the end timeout.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#end_character LexBot#end_character}
  */
  readonly endCharacter?: string;
  /**
  * How long the bot should wait after the last DTMF character input before assuming that the input has concluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#end_timeout_ms LexBot#end_timeout_ms}
  */
  readonly endTimeoutMs?: number;
  /**
  * The maximum number of DTMF digits allowed in an utterance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#max_length LexBot#max_length}
  */
  readonly maxLength?: number;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecificationToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification {
  /**
  * Specifies the audio input specifications.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#audio_specification LexBot#audio_specification}
  */
  readonly audioSpecification?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationAudioSpecification;
  /**
  * Specifies the settings on DTMF input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#dtmf_specification LexBot#dtmf_specification}
  */
  readonly dtmfSpecification?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationDtmfSpecification;
  /**
  * Time for which a bot waits before assuming that the customer isn't going to speak or press a key. This timeout is shared between Audio and DTMF inputs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#start_timeout_ms LexBot#start_timeout_ms}
  */
  readonly startTimeoutMs?: number;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecificationToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification {
  /**
  * Time for which a bot waits before re-prompting a customer for text input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#start_timeout_ms LexBot#start_timeout_ms}
  */
  readonly startTimeoutMs?: number;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecificationToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecification {
  /**
  * Indicates whether the user can interrupt a speech prompt attempt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * Specifies the allowed input types.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allowed_input_types LexBot#allowed_input_types}
  */
  readonly allowedInputTypes?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAllowedInputTypes;
  /**
  * Specifies the audio and DTMF input specification.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#audio_and_dtmf_input_specification LexBot#audio_and_dtmf_input_specification}
  */
  readonly audioAndDtmfInputSpecification?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationAudioAndDtmfInputSpecification;
  /**
  * Specifies the text input specifications.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text_input_specification LexBot#text_input_specification}
  */
  readonly textInputSpecification?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationTextInputSpecification;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationPromptAttemptsSpecificationToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecification {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * The maximum number of times the bot tries to elicit a resonse from the user using this prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#max_retries LexBot#max_retries}
  */
  readonly maxRetries?: number;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationMessageGroupsListStruct[] | cdktn.IResolvable;
  /**
  * Indicates how a message is selected from a message group among retries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_selection_strategy LexBot#message_selection_strategy}
  */
  readonly messageSelectionStrategy?: string;
  /**
  * Specifies the advanced settings on each attempt of the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#prompt_attempts_specification LexBot#prompt_attempts_specification}
  */
  readonly promptAttemptsSpecification?: { [key: string]: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationPromptAttemptsSpecification } | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecificationToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingPromptSpecification | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentConfirmationSettingPromptSpecificationToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingSampleUtterances {
  /**
  * The sample utterance that Amazon Lex uses to build its machine-learning model to recognize intents/slots.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#utterance LexBot#utterance}
  */
  readonly utterance?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingSampleUtterancesToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingSampleUtterances | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsSampleUtterancesToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingSampleUtterancesToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingSampleUtterances | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsSampleUtterancesToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponse {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseMessageGroupsListStruct[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponseToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationContinueResponse | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessage {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessagePlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageSsmlMessage;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsPlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsPlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsPlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsPlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariations {
  /**
  * A message in a custom format defined by the client application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#custom_payload LexBot#custom_payload}
  */
  readonly customPayload?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsCustomPayload;
  /**
  * A message that defines a response card that the client application can show to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_response_card LexBot#image_response_card}
  */
  readonly imageResponseCard?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsImageResponseCard;
  /**
  * A message in plain text format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#plain_text_message LexBot#plain_text_message}
  */
  readonly plainTextMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsPlainTextMessage;
  /**
  * A message in Speech Synthesis Markup Language (SSML).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#ssml_message LexBot#ssml_message}
  */
  readonly ssmlMessage?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsSsmlMessage;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariationsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariations | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListVariationsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListStruct {
  /**
  * The primary message that Amazon Lex should send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message LexBot#message}
  */
  readonly message?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListMessage;
  /**
  * Message variations to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#variations LexBot#variations}
  */
  readonly variations?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListVariations[] | cdktn.IResolvable;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListStructToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListStructToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListStruct | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponse {
  /**
  * Indicates whether the user can interrupt a speech prompt from the bot.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#allow_interrupt LexBot#allow_interrupt}
  */
  readonly allowInterrupt?: boolean | cdktn.IResolvable;
  /**
  * How often a message should be sent to the user in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#frequency_in_seconds LexBot#frequency_in_seconds}
  */
  readonly frequencyInSeconds?: number;
  /**
  * One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#message_groups_list LexBot#message_groups_list}
  */
  readonly messageGroupsList?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListStruct[] | cdktn.IResolvable;
  /**
  * If Amazon Lex waits longer than this length of time in seconds for a response, it will stop sending messages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#timeout_in_seconds LexBot#timeout_in_seconds}
  */
  readonly timeoutInSeconds?: number;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_interrupt: cdktn.booleanToTerraform(struct!.allowInterrupt),
    frequency_in_seconds: cdktn.numberToTerraform(struct!.frequencyInSeconds),
    message_groups_list: cdktn.listMapper(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToTerraform, false)(struct!.messageGroupsList),
    timeout_in_seconds: cdktn.numberToTerraform(struct!.timeoutInSeconds),
  }
}


export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_interrupt: {
      value: cdktn.booleanToHclTerraform(struct!.allowInterrupt),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    frequency_in_seconds: {
      value: cdktn.numberToHclTerraform(struct!.frequencyInSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    message_groups_list: {
      value: cdktn.listMapperHcl(lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructToHclTerraform, false)(struct!.messageGroupsList),
      isBlock: true,
      type: "list",
      storageClassType: "LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList",
    },
    timeout_in_seconds: {
      value: cdktn.numberToHclTerraform(struct!.timeoutInSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponse | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowInterrupt !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowInterrupt = this._allowInterrupt;
    }
    if (this._frequencyInSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.frequencyInSeconds = this._frequencyInSeconds;
    }
    if (this._messageGroupsList?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.messageGroupsList = this._messageGroupsList?.internalValue;
    }
    if (this._timeoutInSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeoutInSeconds = this._timeoutInSeconds;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponse | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowInterrupt = undefined;
      this._frequencyInSeconds = undefined;
      this._messageGroupsList.internalValue = undefined;
      this._timeoutInSeconds = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowInterrupt = value.allowInterrupt;
      this._frequencyInSeconds = value.frequencyInSeconds;
      this._messageGroupsList.internalValue = value.messageGroupsList;
      this._timeoutInSeconds = value.timeoutInSeconds;
    }
  }

  // allow_interrupt - computed: true, optional: true, required: false
  private _allowInterrupt?: boolean | cdktn.IResolvable; 
  public get allowInterrupt() {
    return this.getBooleanAttribute('allow_interrupt');
  }
  public set allowInterrupt(value: boolean | cdktn.IResolvable) {
    this._allowInterrupt = value;
  }
  public resetAllowInterrupt() {
    this._allowInterrupt = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowInterruptInput() {
    return this._allowInterrupt;
  }

  // frequency_in_seconds - computed: true, optional: true, required: false
  private _frequencyInSeconds?: number; 
  public get frequencyInSeconds() {
    return this.getNumberAttribute('frequency_in_seconds');
  }
  public set frequencyInSeconds(value: number) {
    this._frequencyInSeconds = value;
  }
  public resetFrequencyInSeconds() {
    this._frequencyInSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get frequencyInSecondsInput() {
    return this._frequencyInSeconds;
  }

  // message_groups_list - computed: true, optional: true, required: false
  private _messageGroupsList = new LexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListStructList(this, "message_groups_list", false);
  public get messageGroupsList() {
    return this._messageGroupsList;
  }
  public putMessageGroupsList(value: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListStruct[] | cdktn.IResolvable) {
    this._messageGroupsList.internalValue = value;
  }
  public resetMessageGroupsList() {
    this._messageGroupsList.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageGroupsListInput(): LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationStillWaitingResponseMessageGroupsListStruct[] | cdktn.IResolvable | undefined {
    return this._messageGroupsList.internalValue;
  }

  // timeout_in_seconds - computed: true, optional: true, required: false
  private _timeoutInSeconds?: number; 
  public get timeoutInSeconds() {
    return this.getNumberAttribute('timeout_in_seconds');
  }
  public set timeoutInSeconds(value: number) {
    this._timeoutInSeconds = value;
  }
  public resetTimeoutInSeconds() {
    this._timeoutInSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutInSecondsInput() {
    return this._timeoutInSeconds;
  }
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageCustomPayload {
  /**
  * The string that is sent to your application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageCustomPayloadToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageCustomPayloadToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageCustomPayload | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCardButtons {
  /**
  * The text that appears on the button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#text LexBot#text}
  */
  readonly text?: string;
  /**
  * The value returned to Amazon Lex when the user chooses this button.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCardButtons | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardButtonsToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCard {
  /**
  * A list of buttons that should be displayed on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#buttons LexBot#buttons}
  */
  readonly buttons?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCardButtons[] | cdktn.IResolvable;
  /**
  * The URL of an image to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#image_url LexBot#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The subtitle to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#subtitle LexBot#subtitle}
  */
  readonly subtitle?: string;
  /**
  * The title to display on the response card.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#title LexBot#title}
  */
  readonly title?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageImageResponseCard | cdktn.IResolvable): any {
  return lexBotBotLocalesIntentsIntentClosingSettingClosingResponseMessageGroupsListMessageImageResponseCardToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessagePlainTextMessage {
  /**
  * The message to send to the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessagePlainTextMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessagePlainTextMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessagePlainTextMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
export interface LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageSsmlMessage {
  /**
  * The SSML text that defines the prompt.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/lex_bot#value LexBot#value}
  */
  readonly value?: string;
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageSsmlMessageToTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToTerraform(struct);
}

export function lexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageSsmlMessageToHclTerraform(struct?: LexBotBotLocalesIntentsSlotsValueElicitationSettingWaitAndContinueSpecificationWaitingResponseMessageGroupsListMessageSsmlMessage | cdktn.IResolvable): any {
  return lexBotBotLocalesSlotTypesSlotTypeValuesSampleValueToHclTerraform(struct);
}
