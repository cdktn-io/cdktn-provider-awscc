/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsccCredentialbrokerCredentialProviderConfig extends cdktn.TerraformMetaArguments {
  /**
  * Uniquely identifies the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider#id DataAwsccCredentialbrokerCredentialProvider#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutputToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutputToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // api_key_secret_arn - computed: true, optional: false, required: false
  public get apiKeySecretArn() {
    return this.getStringAttribute('api_key_secret_arn');
  }

  // api_key_secret_json_key - computed: true, optional: false, required: false
  public get apiKeySecretJsonKey() {
    return this.getStringAttribute('api_key_secret_json_key');
  }

  // api_key_secret_source - computed: true, optional: false, required: false
  public get apiKeySecretSource() {
    return this.getStringAttribute('api_key_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // api_key_secret_output - computed: true, optional: false, required: false
  private _apiKeySecretOutput = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutputOutputReference(this, "api_key_secret_output");
  public get apiKeySecretOutput() {
    return this._apiKeySecretOutput;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // kms_key_identifier - computed: true, optional: false, required: false
  public get kmsKeyIdentifier() {
    return this.getStringAttribute('kms_key_identifier');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // customer_managed - computed: true, optional: false, required: false
  private _customerManaged = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedOutputReference(this, "customer_managed");
  public get customerManaged() {
    return this._customerManaged;
  }

  // service_managed - computed: true, optional: false, required: false
  public get serviceManaged() {
    return this.getStringAttribute('service_managed');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret_arn - computed: true, optional: false, required: false
  public get clientSecretArn() {
    return this.getStringAttribute('client_secret_arn');
  }

  // client_secret_json_key - computed: true, optional: false, required: false
  public get clientSecretJsonKey() {
    return this.getStringAttribute('client_secret_json_key');
  }

  // client_secret_source - computed: true, optional: false, required: false
  public get clientSecretSource() {
    return this.getStringAttribute('client_secret_source');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // atlassian_configuration - computed: true, optional: false, required: false
  private _atlassianConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOutputReference(this, "atlassian_configuration");
  public get atlassianConfiguration() {
    return this._atlassianConfiguration;
  }

  // cognito_configuration - computed: true, optional: false, required: false
  private _cognitoConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOutputReference(this, "cognito_configuration");
  public get cognitoConfiguration() {
    return this._cognitoConfiguration;
  }

  // custom_configuration - computed: true, optional: false, required: false
  private _customConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOutputReference(this, "custom_configuration");
  public get customConfiguration() {
    return this._customConfiguration;
  }

  // github_configuration - computed: true, optional: false, required: false
  private _githubConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOutputReference(this, "github_configuration");
  public get githubConfiguration() {
    return this._githubConfiguration;
  }

  // google_configuration - computed: true, optional: false, required: false
  private _googleConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOutputReference(this, "google_configuration");
  public get googleConfiguration() {
    return this._googleConfiguration;
  }

  // linkedin_configuration - computed: true, optional: false, required: false
  private _linkedinConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOutputReference(this, "linkedin_configuration");
  public get linkedinConfiguration() {
    return this._linkedinConfiguration;
  }

  // microsoft_configuration - computed: true, optional: false, required: false
  private _microsoftConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOutputReference(this, "microsoft_configuration");
  public get microsoftConfiguration() {
    return this._microsoftConfiguration;
  }

  // okta_configuration - computed: true, optional: false, required: false
  private _oktaConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOutputReference(this, "okta_configuration");
  public get oktaConfiguration() {
    return this._oktaConfiguration;
  }

  // salesforce_configuration - computed: true, optional: false, required: false
  private _salesforceConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOutputReference(this, "salesforce_configuration");
  public get salesforceConfiguration() {
    return this._salesforceConfiguration;
  }

  // slack_configuration - computed: true, optional: false, required: false
  private _slackConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOutputReference(this, "slack_configuration");
  public get slackConfiguration() {
    return this._slackConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // allowed_grant_types - computed: true, optional: false, required: false
  public get allowedGrantTypes() {
    return cdktn.Fn.tolist(this.getListAttribute('allowed_grant_types'));
  }

  // allowed_session_binding_urls - computed: true, optional: false, required: false
  public get allowedSessionBindingUrls() {
    return cdktn.Fn.tolist(this.getListAttribute('allowed_session_binding_urls'));
  }

  // callback_urls - computed: true, optional: false, required: false
  public get callbackUrls() {
    return cdktn.Fn.tolist(this.getListAttribute('callback_urls'));
  }

  // encryption_configuration - computed: true, optional: false, required: false
  private _encryptionConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationOutputReference(this, "encryption_configuration");
  public get encryptionConfiguration() {
    return this._encryptionConfiguration;
  }

  // encryption_source - computed: true, optional: false, required: false
  public get encryptionSource() {
    return this.getStringAttribute('encryption_source');
  }

  // idc_instance_arn - computed: true, optional: false, required: false
  public get idcInstanceArn() {
    return this.getStringAttribute('idc_instance_arn');
  }

  // identity_center_application_arn - computed: true, optional: false, required: false
  public get identityCenterApplicationArn() {
    return this.getStringAttribute('identity_center_application_arn');
  }

  // vendor_configuration_output - computed: true, optional: false, required: false
  private _vendorConfigurationOutput = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOutputReference(this, "vendor_configuration_output");
  public get vendorConfigurationOutput() {
    return this._vendorConfigurationOutput;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // api_key_configuration - computed: true, optional: false, required: false
  private _apiKeyConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationOutputReference(this, "api_key_configuration");
  public get apiKeyConfiguration() {
    return this._apiKeyConfiguration;
  }

  // oauth_configuration - computed: true, optional: false, required: false
  private _oauthConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationOutputReference(this, "oauth_configuration");
  public get oauthConfiguration() {
    return this._oauthConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // api_key - computed: true, optional: false, required: false
  public get apiKey() {
    return this.getStringAttribute('api_key');
  }

  // api_key_secret_reference - computed: true, optional: false, required: false
  private _apiKeySecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceOutputReference(this, "api_key_secret_reference");
  public get apiKeySecretReference() {
    return this._apiKeySecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // api_key_secret_input - computed: true, optional: false, required: false
  private _apiKeySecretInput = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputOutputReference(this, "api_key_secret_input");
  public get apiKeySecretInput() {
    return this._apiKeySecretInput;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // kms_key_identifier - computed: true, optional: false, required: false
  public get kmsKeyIdentifier() {
    return this.getStringAttribute('kms_key_identifier');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // customer_managed - computed: true, optional: false, required: false
  private _customerManaged = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedOutputReference(this, "customer_managed");
  public get customerManaged() {
    return this._customerManaged;
  }

  // inherit_from_pool - computed: true, optional: false, required: false
  public get inheritFromPool() {
    return this.getStringAttribute('inherit_from_pool');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // cognito_region - computed: true, optional: false, required: false
  public get cognitoRegion() {
    return this.getStringAttribute('cognito_region');
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }

  // user_pool_id - computed: true, optional: false, required: false
  public get userPoolId() {
    return this.getStringAttribute('user_pool_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_endpoint - computed: true, optional: false, required: false
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }

  // issuer - computed: true, optional: false, required: false
  public get issuer() {
    return this.getStringAttribute('issuer');
  }

  // token_endpoint - computed: true, optional: false, required: false
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }

  // tenant_id - computed: true, optional: false, required: false
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // okta_domain - computed: true, optional: false, required: false
  public get oktaDomain() {
    return this.getStringAttribute('okta_domain');
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // credential_provider - computed: true, optional: false, required: false
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }

  // credential_provider_self - computed: true, optional: false, required: false
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }

  // iam_identity_center - computed: true, optional: false, required: false
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // actor_token_content - computed: true, optional: false, required: false
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }

  // actor_token_scopes - computed: true, optional: false, required: false
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_client - computed: true, optional: false, required: false
  public get noClient() {
    return this.getStringAttribute('no_client');
  }

  // requester_client_authentication_configuration - computed: true, optional: false, required: false
  private _requesterClientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // instance_url - computed: true, optional: false, required: false
  public get instanceUrl() {
    return this.getStringAttribute('instance_url');
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // json_key - computed: true, optional: false, required: false
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }

  // secret_id - computed: true, optional: false, required: false
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_secret - computed: true, optional: false, required: false
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }

  // client_secret_reference - computed: true, optional: false, required: false
  private _clientSecretReference = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_method - computed: true, optional: false, required: false
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }

  // client_id - computed: true, optional: false, required: false
  public get clientId() {
    return this.getStringAttribute('client_id');
  }

  // client_secret - computed: true, optional: false, required: false
  private _clientSecret = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // atlassian_configuration - computed: true, optional: false, required: false
  private _atlassianConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationOutputReference(this, "atlassian_configuration");
  public get atlassianConfiguration() {
    return this._atlassianConfiguration;
  }

  // cognito_configuration - computed: true, optional: false, required: false
  private _cognitoConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOutputReference(this, "cognito_configuration");
  public get cognitoConfiguration() {
    return this._cognitoConfiguration;
  }

  // custom_configuration - computed: true, optional: false, required: false
  private _customConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOutputReference(this, "custom_configuration");
  public get customConfiguration() {
    return this._customConfiguration;
  }

  // github_configuration - computed: true, optional: false, required: false
  private _githubConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationOutputReference(this, "github_configuration");
  public get githubConfiguration() {
    return this._githubConfiguration;
  }

  // google_configuration - computed: true, optional: false, required: false
  private _googleConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationOutputReference(this, "google_configuration");
  public get googleConfiguration() {
    return this._googleConfiguration;
  }

  // linkedin_configuration - computed: true, optional: false, required: false
  private _linkedinConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationOutputReference(this, "linkedin_configuration");
  public get linkedinConfiguration() {
    return this._linkedinConfiguration;
  }

  // microsoft_configuration - computed: true, optional: false, required: false
  private _microsoftConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOutputReference(this, "microsoft_configuration");
  public get microsoftConfiguration() {
    return this._microsoftConfiguration;
  }

  // okta_configuration - computed: true, optional: false, required: false
  private _oktaConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOutputReference(this, "okta_configuration");
  public get oktaConfiguration() {
    return this._oktaConfiguration;
  }

  // salesforce_configuration - computed: true, optional: false, required: false
  private _salesforceConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOutputReference(this, "salesforce_configuration");
  public get salesforceConfiguration() {
    return this._salesforceConfiguration;
  }

  // slack_configuration - computed: true, optional: false, required: false
  private _slackConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationOutputReference(this, "slack_configuration");
  public get slackConfiguration() {
    return this._slackConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // allowed_grant_types - computed: true, optional: false, required: false
  public get allowedGrantTypes() {
    return cdktn.Fn.tolist(this.getListAttribute('allowed_grant_types'));
  }

  // allowed_session_binding_urls - computed: true, optional: false, required: false
  public get allowedSessionBindingUrls() {
    return cdktn.Fn.tolist(this.getListAttribute('allowed_session_binding_urls'));
  }

  // provider_encryption_configuration - computed: true, optional: false, required: false
  private _providerEncryptionConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationOutputReference(this, "provider_encryption_configuration");
  public get providerEncryptionConfiguration() {
    return this._providerEncryptionConfiguration;
  }

  // vendor_configuration_input - computed: true, optional: false, required: false
  private _vendorConfigurationInput = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOutputReference(this, "vendor_configuration_input");
  public get vendorConfigurationInput() {
    return this._vendorConfigurationInput;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInput {
}

export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInput | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInput | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // api_key_configuration - computed: true, optional: false, required: false
  private _apiKeyConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationOutputReference(this, "api_key_configuration");
  public get apiKeyConfiguration() {
    return this._apiKeyConfiguration;
  }

  // oauth_configuration - computed: true, optional: false, required: false
  private _oauthConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationOutputReference(this, "oauth_configuration");
  public get oauthConfiguration() {
    return this._oauthConfiguration;
  }
}
export interface DataAwsccCredentialbrokerCredentialProviderTags {
}

export function dataAwsccCredentialbrokerCredentialProviderTagsToTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsccCredentialbrokerCredentialProviderTagsToHclTerraform(struct?: DataAwsccCredentialbrokerCredentialProviderTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsccCredentialbrokerCredentialProviderTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataAwsccCredentialbrokerCredentialProviderTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsccCredentialbrokerCredentialProviderTags | undefined) {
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

export class DataAwsccCredentialbrokerCredentialProviderTagsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsccCredentialbrokerCredentialProviderTagsOutputReference {
    return new DataAwsccCredentialbrokerCredentialProviderTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider awscc_credentialbroker_credential_provider}
*/
export class DataAwsccCredentialbrokerCredentialProvider extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_credentialbroker_credential_provider";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsccCredentialbrokerCredentialProvider resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsccCredentialbrokerCredentialProvider to import
  * @param importFromId The id of the existing DataAwsccCredentialbrokerCredentialProvider that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsccCredentialbrokerCredentialProvider to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_credentialbroker_credential_provider", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider awscc_credentialbroker_credential_provider} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsccCredentialbrokerCredentialProviderConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsccCredentialbrokerCredentialProviderConfig) {
    super(scope, id, {
      terraformResourceType: 'awscc_credentialbroker_credential_provider',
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

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // credential_provider_arn - computed: true, optional: false, required: false
  public get credentialProviderArn() {
    return this.getStringAttribute('credential_provider_arn');
  }

  // credential_provider_identifier - computed: true, optional: false, required: false
  public get credentialProviderIdentifier() {
    return this.getStringAttribute('credential_provider_identifier');
  }

  // credential_provider_pool_identifier - computed: true, optional: false, required: false
  public get credentialProviderPoolIdentifier() {
    return this.getStringAttribute('credential_provider_pool_identifier');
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

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // provider_configuration - computed: true, optional: false, required: false
  private _providerConfiguration = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationOutputReference(this, "provider_configuration");
  public get providerConfiguration() {
    return this._providerConfiguration;
  }

  // provider_configuration_input - computed: true, optional: false, required: false
  private _providerConfigurationInput = new DataAwsccCredentialbrokerCredentialProviderProviderConfigurationInputOutputReference(this, "provider_configuration_input");
  public get providerConfigurationInput() {
    return this._providerConfigurationInput;
  }

  // provider_type - computed: true, optional: false, required: false
  public get providerType() {
    return this.getStringAttribute('provider_type');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsccCredentialbrokerCredentialProviderTagsList(this, "tags", true);
  public get tags() {
    return this._tags;
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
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
