/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface CloudextensionsProfileEntryConfig extends cdktn.TerraformMetaArguments {
  /**
  * The capability paths to approve. Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#approve CloudextensionsProfileEntry#approve}
  */
  readonly approve?: string[];
  /**
  * A description of the entry.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#description CloudextensionsProfileEntry#description}
  */
  readonly description?: string;
  /**
  * The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#execution_role CloudextensionsProfileEntry#execution_role}
  */
  readonly executionRole?: string;
  /**
  * The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_id CloudextensionsProfileEntry#extension_id}
  */
  readonly extensionId: string;
  /**
  * Options for the interfaces the extension declares, one item per interface id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interfaces CloudextensionsProfileEntry#interfaces}
  */
  readonly interfaces?: CloudextensionsProfileEntryInterfaces[] | cdktn.IResolvable;
  /**
  * The name of the entry, unique within its profile. Defaults to the name of the extension.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#name CloudextensionsProfileEntry#name}
  */
  readonly name?: string;
  /**
  * The identifier of the profile this entry belongs to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#profile_id CloudextensionsProfileEntry#profile_id}
  */
  readonly profileId: string;
  /**
  * The setting values to use for this extension, as free-form JSON. Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#settings CloudextensionsProfileEntry#settings}
  */
  readonly settings?: string;
  /**
  * Tags to assign to the profile entry.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#tags CloudextensionsProfileEntry#tags}
  */
  readonly tags?: CloudextensionsProfileEntryTags[] | cdktn.IResolvable;
  /**
  * Controls which extension version this entry tracks and how it adopts new releases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_policy CloudextensionsProfileEntry#version_policy}
  */
  readonly versionPolicy?: CloudextensionsProfileEntryVersionPolicy;
}
export interface CloudextensionsProfileEntryApprovedAws {
}

export function cloudextensionsProfileEntryApprovedAwsToTerraform(struct?: CloudextensionsProfileEntryApprovedAws): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryApprovedAwsToHclTerraform(struct?: CloudextensionsProfileEntryApprovedAws): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryApprovedAwsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryApprovedAws | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryApprovedAws | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // services - computed: true, optional: false, required: false
  private _services = new cdktn.StringListMap(this, "services");
  public get services() {
    return this._services;
  }
}
export interface CloudextensionsProfileEntryApprovedExec {
}

export function cloudextensionsProfileEntryApprovedExecToTerraform(struct?: CloudextensionsProfileEntryApprovedExec): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryApprovedExecToHclTerraform(struct?: CloudextensionsProfileEntryApprovedExec): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryApprovedExecOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryApprovedExec | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryApprovedExec | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // args - computed: true, optional: false, required: false
  public get args() {
    return this.getListAttribute('args');
  }

  // command - computed: true, optional: false, required: false
  public get command() {
    return this.getStringAttribute('command');
  }

  // timeout_in_seconds - computed: true, optional: false, required: false
  public get timeoutInSeconds() {
    return this.getNumberAttribute('timeout_in_seconds');
  }
}
export interface CloudextensionsProfileEntryApprovedFilesystem {
}

export function cloudextensionsProfileEntryApprovedFilesystemToTerraform(struct?: CloudextensionsProfileEntryApprovedFilesystem): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryApprovedFilesystemToHclTerraform(struct?: CloudextensionsProfileEntryApprovedFilesystem): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryApprovedFilesystemOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryApprovedFilesystem | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryApprovedFilesystem | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // access_mode - computed: true, optional: false, required: false
  public get accessMode() {
    return this.getStringAttribute('access_mode');
  }

  // create_mode - computed: true, optional: false, required: false
  public get createMode() {
    return this.getStringAttribute('create_mode');
  }

  // directory - computed: true, optional: false, required: false
  public get directory() {
    return this.getStringAttribute('directory');
  }

  // paths - computed: true, optional: false, required: false
  public get paths() {
    return this.getListAttribute('paths');
  }
}
export interface CloudextensionsProfileEntryApproved {
}

export function cloudextensionsProfileEntryApprovedToTerraform(struct?: CloudextensionsProfileEntryApproved): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryApprovedToHclTerraform(struct?: CloudextensionsProfileEntryApproved): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryApprovedOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectKey the key of this item in the map
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectKey: string) {
    super(terraformResource, terraformAttribute, false, complexObjectKey);
  }

  public get internalValue(): CloudextensionsProfileEntryApproved | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryApproved | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // aws - computed: true, optional: false, required: false
  private _aws = new CloudextensionsProfileEntryApprovedAwsOutputReference(this, "aws");
  public get aws() {
    return this._aws;
  }

  // exec - computed: true, optional: false, required: false
  private _exec = new CloudextensionsProfileEntryApprovedExecOutputReference(this, "exec");
  public get exec() {
    return this._exec;
  }

  // filesystem - computed: true, optional: false, required: false
  private _filesystem = new CloudextensionsProfileEntryApprovedFilesystemOutputReference(this, "filesystem");
  public get filesystem() {
    return this._filesystem;
  }
}

export class CloudextensionsProfileEntryApprovedMap extends cdktn.ComplexMap {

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
  public get(key: string): CloudextensionsProfileEntryApprovedOutputReference {
    return new CloudextensionsProfileEntryApprovedOutputReference(this.terraformResource, this.terraformAttribute, key);
  }
}
export interface CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey {
}

export function cloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyToTerraform(struct?: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyToHclTerraform(struct?: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // access_key_id - computed: true, optional: false, required: false
  public get accessKeyId() {
    return this.getStringAttribute('access_key_id');
  }
}
export interface CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication {
}

export function cloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationToTerraform(struct?: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationToHclTerraform(struct?: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // extension_key - computed: true, optional: false, required: false
  private _extensionKey = new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(this, "extension_key");
  public get extensionKey() {
    return this._extensionKey;
  }

  // none - computed: true, optional: false, required: false
  public get none() {
    return this.getBooleanAttribute('none');
  }

  // runtime_credentials - computed: true, optional: false, required: false
  public get runtimeCredentials() {
    return this.getStringAttribute('runtime_credentials');
  }
}
export interface CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp {
}

export function cloudextensionsProfileEntryInheritedInterfaceDefaultsHttpToTerraform(struct?: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryInheritedInterfaceDefaultsHttpToHclTerraform(struct?: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authentication - computed: true, optional: false, required: false
  private _authentication = new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
}
export interface CloudextensionsProfileEntryInheritedInterfaceDefaults {
}

export function cloudextensionsProfileEntryInheritedInterfaceDefaultsToTerraform(struct?: CloudextensionsProfileEntryInheritedInterfaceDefaults): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryInheritedInterfaceDefaultsToHclTerraform(struct?: CloudextensionsProfileEntryInheritedInterfaceDefaults): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInheritedInterfaceDefaults | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInheritedInterfaceDefaults | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // http - computed: true, optional: false, required: false
  private _http = new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference(this, "http");
  public get http() {
    return this._http;
  }
}
export interface CloudextensionsProfileEntryInherited {
}

export function cloudextensionsProfileEntryInheritedToTerraform(struct?: CloudextensionsProfileEntryInherited): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function cloudextensionsProfileEntryInheritedToHclTerraform(struct?: CloudextensionsProfileEntryInherited): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CloudextensionsProfileEntryInheritedOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInherited | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInherited | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // execution_role - computed: true, optional: false, required: false
  public get executionRole() {
    return this.getStringAttribute('execution_role');
  }

  // interface_defaults - computed: true, optional: false, required: false
  private _interfaceDefaults = new CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference(this, "interface_defaults");
  public get interfaceDefaults() {
    return this._interfaceDefaults;
  }
}
export interface CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey {
  /**
  * The secret key value supplied inline.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#literal CloudextensionsProfileEntry#literal}
  */
  readonly literal?: string;
  /**
  * The ARN of a Secrets Manager secret holding the secret key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#reference CloudextensionsProfileEntry#reference}
  */
  readonly reference?: string;
}

export function cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyToTerraform(struct?: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    literal: cdktn.stringToTerraform(struct!.literal),
    reference: cdktn.stringToTerraform(struct!.reference),
  }
}


export function cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyToHclTerraform(struct?: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    literal: {
      value: cdktn.stringToHclTerraform(struct!.literal),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    reference: {
      value: cdktn.stringToHclTerraform(struct!.reference),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._literal !== undefined) {
      hasAnyValues = true;
      internalValueResult.literal = this._literal;
    }
    if (this._reference !== undefined) {
      hasAnyValues = true;
      internalValueResult.reference = this._reference;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._literal = undefined;
      this._reference = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._literal = value.literal;
      this._reference = value.reference;
    }
  }

  // literal - computed: true, optional: true, required: false
  private _literal?: string; 
  public get literal() {
    return this.getStringAttribute('literal');
  }
  public set literal(value: string) {
    this._literal = value;
  }
  public resetLiteral() {
    this._literal = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get literalInput() {
    return this._literal;
  }

  // reference - computed: true, optional: true, required: false
  private _reference?: string; 
  public get reference() {
    return this.getStringAttribute('reference');
  }
  public set reference(value: string) {
    this._reference = value;
  }
  public resetReference() {
    this._reference = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get referenceInput() {
    return this._reference;
  }
}
export interface CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey {
  /**
  * The service-generated access key id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#access_key_id CloudextensionsProfileEntry#access_key_id}
  */
  readonly accessKeyId?: string;
  /**
  * The secret key, supplied inline or by reference to a Secrets Manager secret. Omit it to have the service generate one.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#secret_key CloudextensionsProfileEntry#secret_key}
  */
  readonly secretKey?: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey;
}

export function cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyToTerraform(struct?: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_key_id: cdktn.stringToTerraform(struct!.accessKeyId),
    secret_key: cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyToTerraform(struct!.secretKey),
  }
}


export function cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyToHclTerraform(struct?: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_key_id: {
      value: cdktn.stringToHclTerraform(struct!.accessKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_key: {
      value: cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyToHclTerraform(struct!.secretKey),
      isBlock: true,
      type: "struct",
      storageClassType: "CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeyId = this._accessKeyId;
    }
    if (this._secretKey?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretKey = this._secretKey?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accessKeyId = undefined;
      this._secretKey.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accessKeyId = value.accessKeyId;
      this._secretKey.internalValue = value.secretKey;
    }
  }

  // access_key_id - computed: true, optional: true, required: false
  private _accessKeyId?: string; 
  public get accessKeyId() {
    return this.getStringAttribute('access_key_id');
  }
  public set accessKeyId(value: string) {
    this._accessKeyId = value;
  }
  public resetAccessKeyId() {
    this._accessKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeyIdInput() {
    return this._accessKeyId;
  }

  // secret_key - computed: true, optional: true, required: false
  private _secretKey = new CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference(this, "secret_key");
  public get secretKey() {
    return this._secretKey;
  }
  public putSecretKey(value: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey) {
    this._secretKey.internalValue = value;
  }
  public resetSecretKey() {
    this._secretKey.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretKeyInput() {
    return this._secretKey.internalValue;
  }
}
export interface CloudextensionsProfileEntryInterfacesHttpAuthentication {
  /**
  * Clients sign their requests with SigV4 using a key the service issues for the interface.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_key CloudextensionsProfileEntry#extension_key}
  */
  readonly extensionKey?: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey;
  /**
  * Whether clients may interact with the extension interface without authenticating.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#none CloudextensionsProfileEntry#none}
  */
  readonly none?: boolean | cdktn.IResolvable;
  /**
  * Clients sign their requests with SigV4 using the AWS credentials the runtime holds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#runtime_credentials CloudextensionsProfileEntry#runtime_credentials}
  */
  readonly runtimeCredentials?: string;
}

export function cloudextensionsProfileEntryInterfacesHttpAuthenticationToTerraform(struct?: CloudextensionsProfileEntryInterfacesHttpAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    extension_key: cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyToTerraform(struct!.extensionKey),
    none: cdktn.booleanToTerraform(struct!.none),
    runtime_credentials: cdktn.stringToTerraform(struct!.runtimeCredentials),
  }
}


export function cloudextensionsProfileEntryInterfacesHttpAuthenticationToHclTerraform(struct?: CloudextensionsProfileEntryInterfacesHttpAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    extension_key: {
      value: cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyToHclTerraform(struct!.extensionKey),
      isBlock: true,
      type: "struct",
      storageClassType: "CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey",
    },
    none: {
      value: cdktn.booleanToHclTerraform(struct!.none),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    runtime_credentials: {
      value: cdktn.stringToHclTerraform(struct!.runtimeCredentials),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInterfacesHttpAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._extensionKey?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.extensionKey = this._extensionKey?.internalValue;
    }
    if (this._none !== undefined) {
      hasAnyValues = true;
      internalValueResult.none = this._none;
    }
    if (this._runtimeCredentials !== undefined) {
      hasAnyValues = true;
      internalValueResult.runtimeCredentials = this._runtimeCredentials;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInterfacesHttpAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._extensionKey.internalValue = undefined;
      this._none = undefined;
      this._runtimeCredentials = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._extensionKey.internalValue = value.extensionKey;
      this._none = value.none;
      this._runtimeCredentials = value.runtimeCredentials;
    }
  }

  // extension_key - computed: true, optional: true, required: false
  private _extensionKey = new CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference(this, "extension_key");
  public get extensionKey() {
    return this._extensionKey;
  }
  public putExtensionKey(value: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey) {
    this._extensionKey.internalValue = value;
  }
  public resetExtensionKey() {
    this._extensionKey.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get extensionKeyInput() {
    return this._extensionKey.internalValue;
  }

  // none - computed: true, optional: true, required: false
  private _none?: boolean | cdktn.IResolvable; 
  public get none() {
    return this.getBooleanAttribute('none');
  }
  public set none(value: boolean | cdktn.IResolvable) {
    this._none = value;
  }
  public resetNone() {
    this._none = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noneInput() {
    return this._none;
  }

  // runtime_credentials - computed: true, optional: true, required: false
  private _runtimeCredentials?: string; 
  public get runtimeCredentials() {
    return this.getStringAttribute('runtime_credentials');
  }
  public set runtimeCredentials(value: string) {
    this._runtimeCredentials = value;
  }
  public resetRuntimeCredentials() {
    this._runtimeCredentials = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get runtimeCredentialsInput() {
    return this._runtimeCredentials;
  }
}
export interface CloudextensionsProfileEntryInterfacesHttp {
  /**
  * How clients authenticate to the interface. When omitted, the interface uses the profile default.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#authentication CloudextensionsProfileEntry#authentication}
  */
  readonly authentication?: CloudextensionsProfileEntryInterfacesHttpAuthentication;
  /**
  * The base path the service serves the interface under, one path segment without a slash.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#base_path CloudextensionsProfileEntry#base_path}
  */
  readonly basePath?: string;
}

export function cloudextensionsProfileEntryInterfacesHttpToTerraform(struct?: CloudextensionsProfileEntryInterfacesHttp | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    authentication: cloudextensionsProfileEntryInterfacesHttpAuthenticationToTerraform(struct!.authentication),
    base_path: cdktn.stringToTerraform(struct!.basePath),
  }
}


export function cloudextensionsProfileEntryInterfacesHttpToHclTerraform(struct?: CloudextensionsProfileEntryInterfacesHttp | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    authentication: {
      value: cloudextensionsProfileEntryInterfacesHttpAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "struct",
      storageClassType: "CloudextensionsProfileEntryInterfacesHttpAuthentication",
    },
    base_path: {
      value: cdktn.stringToHclTerraform(struct!.basePath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudextensionsProfileEntryInterfacesHttpOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryInterfacesHttp | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    if (this._basePath !== undefined) {
      hasAnyValues = true;
      internalValueResult.basePath = this._basePath;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInterfacesHttp | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._authentication.internalValue = undefined;
      this._basePath = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._authentication.internalValue = value.authentication;
      this._basePath = value.basePath;
    }
  }

  // authentication - computed: true, optional: true, required: false
  private _authentication = new CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: CloudextensionsProfileEntryInterfacesHttpAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }

  // base_path - computed: true, optional: true, required: false
  private _basePath?: string; 
  public get basePath() {
    return this.getStringAttribute('base_path');
  }
  public set basePath(value: string) {
    this._basePath = value;
  }
  public resetBasePath() {
    this._basePath = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get basePathInput() {
    return this._basePath;
  }
}
export interface CloudextensionsProfileEntryInterfaces {
  /**
  * Options for an HTTP interface.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#http CloudextensionsProfileEntry#http}
  */
  readonly http?: CloudextensionsProfileEntryInterfacesHttp;
  /**
  * The id of an interface the extension declares.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interface_id CloudextensionsProfileEntry#interface_id}
  */
  readonly interfaceId?: string;
}

export function cloudextensionsProfileEntryInterfacesToTerraform(struct?: CloudextensionsProfileEntryInterfaces | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    http: cloudextensionsProfileEntryInterfacesHttpToTerraform(struct!.http),
    interface_id: cdktn.stringToTerraform(struct!.interfaceId),
  }
}


export function cloudextensionsProfileEntryInterfacesToHclTerraform(struct?: CloudextensionsProfileEntryInterfaces | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    http: {
      value: cloudextensionsProfileEntryInterfacesHttpToHclTerraform(struct!.http),
      isBlock: true,
      type: "struct",
      storageClassType: "CloudextensionsProfileEntryInterfacesHttp",
    },
    interface_id: {
      value: cdktn.stringToHclTerraform(struct!.interfaceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudextensionsProfileEntryInterfacesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): CloudextensionsProfileEntryInterfaces | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._http?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.http = this._http?.internalValue;
    }
    if (this._interfaceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.interfaceId = this._interfaceId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryInterfaces | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._http.internalValue = undefined;
      this._interfaceId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._http.internalValue = value.http;
      this._interfaceId = value.interfaceId;
    }
  }

  // http - computed: true, optional: true, required: false
  private _http = new CloudextensionsProfileEntryInterfacesHttpOutputReference(this, "http");
  public get http() {
    return this._http;
  }
  public putHttp(value: CloudextensionsProfileEntryInterfacesHttp) {
    this._http.internalValue = value;
  }
  public resetHttp() {
    this._http.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpInput() {
    return this._http.internalValue;
  }

  // interface_id - computed: true, optional: true, required: false
  private _interfaceId?: string; 
  public get interfaceId() {
    return this.getStringAttribute('interface_id');
  }
  public set interfaceId(value: string) {
    this._interfaceId = value;
  }
  public resetInterfaceId() {
    this._interfaceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get interfaceIdInput() {
    return this._interfaceId;
  }
}

export class CloudextensionsProfileEntryInterfacesList extends cdktn.ComplexList {
  public internalValue? : CloudextensionsProfileEntryInterfaces[] | cdktn.IResolvable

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
  public get(index: number): CloudextensionsProfileEntryInterfacesOutputReference {
    return new CloudextensionsProfileEntryInterfacesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface CloudextensionsProfileEntryTags {
  /**
  * The key of the tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#key CloudextensionsProfileEntry#key}
  */
  readonly key?: string;
  /**
  * The value of the tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#value CloudextensionsProfileEntry#value}
  */
  readonly value?: string;
}

export function cloudextensionsProfileEntryTagsToTerraform(struct?: CloudextensionsProfileEntryTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function cloudextensionsProfileEntryTagsToHclTerraform(struct?: CloudextensionsProfileEntryTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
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

export class CloudextensionsProfileEntryTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): CloudextensionsProfileEntryTags | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryTags | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._key = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._key = value.key;
      this._value = value.value;
    }
  }

  // key - computed: true, optional: true, required: false
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  public resetKey() {
    this._key = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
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

export class CloudextensionsProfileEntryTagsList extends cdktn.ComplexList {
  public internalValue? : CloudextensionsProfileEntryTags[] | cdktn.IResolvable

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
  public get(index: number): CloudextensionsProfileEntryTagsOutputReference {
    return new CloudextensionsProfileEntryTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface CloudextensionsProfileEntryVersionPolicy {
  /**
  * The update strategy to use when a new extension version is available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#update_strategy CloudextensionsProfileEntry#update_strategy}
  */
  readonly updateStrategy?: string;
  /**
  * An optional version selector that constrains which extension versions are eligible.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_selector CloudextensionsProfileEntry#version_selector}
  */
  readonly versionSelector?: string;
}

export function cloudextensionsProfileEntryVersionPolicyToTerraform(struct?: CloudextensionsProfileEntryVersionPolicy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    update_strategy: cdktn.stringToTerraform(struct!.updateStrategy),
    version_selector: cdktn.stringToTerraform(struct!.versionSelector),
  }
}


export function cloudextensionsProfileEntryVersionPolicyToHclTerraform(struct?: CloudextensionsProfileEntryVersionPolicy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    update_strategy: {
      value: cdktn.stringToHclTerraform(struct!.updateStrategy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    version_selector: {
      value: cdktn.stringToHclTerraform(struct!.versionSelector),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CloudextensionsProfileEntryVersionPolicyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CloudextensionsProfileEntryVersionPolicy | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._updateStrategy !== undefined) {
      hasAnyValues = true;
      internalValueResult.updateStrategy = this._updateStrategy;
    }
    if (this._versionSelector !== undefined) {
      hasAnyValues = true;
      internalValueResult.versionSelector = this._versionSelector;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CloudextensionsProfileEntryVersionPolicy | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._updateStrategy = undefined;
      this._versionSelector = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._updateStrategy = value.updateStrategy;
      this._versionSelector = value.versionSelector;
    }
  }

  // update_strategy - computed: true, optional: true, required: false
  private _updateStrategy?: string; 
  public get updateStrategy() {
    return this.getStringAttribute('update_strategy');
  }
  public set updateStrategy(value: string) {
    this._updateStrategy = value;
  }
  public resetUpdateStrategy() {
    this._updateStrategy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get updateStrategyInput() {
    return this._updateStrategy;
  }

  // version_selector - computed: true, optional: true, required: false
  private _versionSelector?: string; 
  public get versionSelector() {
    return this.getStringAttribute('version_selector');
  }
  public set versionSelector(value: string) {
    this._versionSelector = value;
  }
  public resetVersionSelector() {
    this._versionSelector = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get versionSelectorInput() {
    return this._versionSelector;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry awscc_cloudextensions_profile_entry}
*/
export class CloudextensionsProfileEntry extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_cloudextensions_profile_entry";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the CloudextensionsProfileEntry to import
  * @param importFromId The id of the existing CloudextensionsProfileEntry that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the CloudextensionsProfileEntry to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cloudextensions_profile_entry", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry awscc_cloudextensions_profile_entry} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options CloudextensionsProfileEntryConfig
  */
  public constructor(scope: Construct, id: string, config: CloudextensionsProfileEntryConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_cloudextensions_profile_entry',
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
    this._approve = config.approve;
    this._description = config.description;
    this._executionRole = config.executionRole;
    this._extensionId = config.extensionId;
    this._interfaces.internalValue = config.interfaces;
    this._name = config.name;
    this._profileId = config.profileId;
    this._settings = config.settings;
    this._tags.internalValue = config.tags;
    this._versionPolicy.internalValue = config.versionPolicy;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // approve - computed: true, optional: true, required: false
  private _approve?: string[]; 
  public get approve() {
    return this.getListAttribute('approve');
  }
  public set approve(value: string[]) {
    this._approve = value;
  }
  public resetApprove() {
    this._approve = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get approveInput() {
    return this._approve;
  }

  // approved - computed: true, optional: false, required: false
  private _approved = new CloudextensionsProfileEntryApprovedMap(this, "approved");
  public get approved() {
    return this._approved;
  }

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // description - computed: true, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // effective_settings - computed: true, optional: false, required: false
  public get effectiveSettings() {
    return this.getStringAttribute('effective_settings');
  }

  // execution_role - computed: true, optional: true, required: false
  private _executionRole?: string; 
  public get executionRole() {
    return this.getStringAttribute('execution_role');
  }
  public set executionRole(value: string) {
    this._executionRole = value;
  }
  public resetExecutionRole() {
    this._executionRole = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get executionRoleInput() {
    return this._executionRole;
  }

  // extension_display_name - computed: true, optional: false, required: false
  public get extensionDisplayName() {
    return this.getStringAttribute('extension_display_name');
  }

  // extension_id - computed: false, optional: false, required: true
  private _extensionId?: string; 
  public get extensionId() {
    return this.getStringAttribute('extension_id');
  }
  public set extensionId(value: string) {
    this._extensionId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get extensionIdInput() {
    return this._extensionId;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // inherited - computed: true, optional: false, required: false
  private _inherited = new CloudextensionsProfileEntryInheritedOutputReference(this, "inherited");
  public get inherited() {
    return this._inherited;
  }

  // interfaces - computed: true, optional: true, required: false
  private _interfaces = new CloudextensionsProfileEntryInterfacesList(this, "interfaces", false);
  public get interfaces() {
    return this._interfaces;
  }
  public putInterfaces(value: CloudextensionsProfileEntryInterfaces[] | cdktn.IResolvable) {
    this._interfaces.internalValue = value;
  }
  public resetInterfaces() {
    this._interfaces.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get interfacesInput() {
    return this._interfaces.internalValue;
  }

  // latest_version - computed: true, optional: false, required: false
  public get latestVersion() {
    return this.getStringAttribute('latest_version');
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

  // profile_entry_id - computed: true, optional: false, required: false
  public get profileEntryId() {
    return this.getStringAttribute('profile_entry_id');
  }

  // profile_id - computed: false, optional: false, required: true
  private _profileId?: string; 
  public get profileId() {
    return this.getStringAttribute('profile_id');
  }
  public set profileId(value: string) {
    this._profileId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get profileIdInput() {
    return this._profileId;
  }

  // profile_name - computed: true, optional: false, required: false
  public get profileName() {
    return this.getStringAttribute('profile_name');
  }

  // resolved_version - computed: true, optional: false, required: false
  public get resolvedVersion() {
    return this.getStringAttribute('resolved_version');
  }

  // settings - computed: true, optional: true, required: false
  private _settings?: string; 
  public get settings() {
    return this.getStringAttribute('settings');
  }
  public set settings(value: string) {
    this._settings = value;
  }
  public resetSettings() {
    this._settings = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get settingsInput() {
    return this._settings;
  }

  // tags - computed: true, optional: true, required: false
  private _tags = new CloudextensionsProfileEntryTagsList(this, "tags", false);
  public get tags() {
    return this._tags;
  }
  public putTags(value: CloudextensionsProfileEntryTags[] | cdktn.IResolvable) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags.internalValue;
  }

  // version_policy - computed: true, optional: true, required: false
  private _versionPolicy = new CloudextensionsProfileEntryVersionPolicyOutputReference(this, "version_policy");
  public get versionPolicy() {
    return this._versionPolicy;
  }
  public putVersionPolicy(value: CloudextensionsProfileEntryVersionPolicy) {
    this._versionPolicy.internalValue = value;
  }
  public resetVersionPolicy() {
    this._versionPolicy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get versionPolicyInput() {
    return this._versionPolicy.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      approve: cdktn.listMapper(cdktn.stringToTerraform, false)(this._approve),
      description: cdktn.stringToTerraform(this._description),
      execution_role: cdktn.stringToTerraform(this._executionRole),
      extension_id: cdktn.stringToTerraform(this._extensionId),
      interfaces: cdktn.listMapper(cloudextensionsProfileEntryInterfacesToTerraform, false)(this._interfaces.internalValue),
      name: cdktn.stringToTerraform(this._name),
      profile_id: cdktn.stringToTerraform(this._profileId),
      settings: cdktn.stringToTerraform(this._settings),
      tags: cdktn.listMapper(cloudextensionsProfileEntryTagsToTerraform, false)(this._tags.internalValue),
      version_policy: cloudextensionsProfileEntryVersionPolicyToTerraform(this._versionPolicy.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      approve: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._approve),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      description: {
        value: cdktn.stringToHclTerraform(this._description),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      execution_role: {
        value: cdktn.stringToHclTerraform(this._executionRole),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      extension_id: {
        value: cdktn.stringToHclTerraform(this._extensionId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      interfaces: {
        value: cdktn.listMapperHcl(cloudextensionsProfileEntryInterfacesToHclTerraform, false)(this._interfaces.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "CloudextensionsProfileEntryInterfacesList",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      profile_id: {
        value: cdktn.stringToHclTerraform(this._profileId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      settings: {
        value: cdktn.stringToHclTerraform(this._settings),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      tags: {
        value: cdktn.listMapperHcl(cloudextensionsProfileEntryTagsToHclTerraform, false)(this._tags.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "CloudextensionsProfileEntryTagsList",
      },
      version_policy: {
        value: cloudextensionsProfileEntryVersionPolicyToHclTerraform(this._versionPolicy.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "CloudextensionsProfileEntryVersionPolicy",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
