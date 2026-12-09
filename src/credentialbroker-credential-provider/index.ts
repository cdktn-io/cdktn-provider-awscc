/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface CredentialbrokerCredentialProviderConfig extends cdktn.TerraformMetaArguments {
  /**
  * Service-generated identifier of a credential provider pool. Opaque and stable for the life of
  * the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_pool_identifier CredentialbrokerCredentialProvider#credential_provider_pool_identifier}
  */
  readonly credentialProviderPoolIdentifier: string;
  /**
  * The name of a credential provider. Must be unique among the providers that currently exist in
  * the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted
  * provider's name becomes available for reuse.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#name CredentialbrokerCredentialProvider#name}
  */
  readonly name: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#provider_configuration_input CredentialbrokerCredentialProvider#provider_configuration_input}
  */
  readonly providerConfigurationInput: CredentialbrokerCredentialProviderProviderConfigurationInput;
  /**
  * An array of key-value pairs to apply to this resource. You can specify up to 50 tags.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#tags CredentialbrokerCredentialProvider#tags}
  */
  readonly tags?: CredentialbrokerCredentialProviderTags[] | cdktn.IResolvable;
}
export interface CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput {
}

export function credentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutputToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutputToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutput | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // api_key_secret_output - computed: true, optional: false, required: false
  private _apiKeySecretOutput = new CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationApiKeySecretOutputOutputReference(this, "api_key_secret_output");
  public get apiKeySecretOutput() {
    return this._apiKeySecretOutput;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManaged | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // customer_managed - computed: true, optional: false, required: false
  private _customerManaged = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedOutputReference(this, "customer_managed");
  public get customerManaged() {
    return this._customerManaged;
  }

  // service_managed - computed: true, optional: false, required: false
  public get serviceManaged() {
    return this.getStringAttribute('service_managed');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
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
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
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
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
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
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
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
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | undefined) {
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
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // subject_token_source - computed: true, optional: false, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }

  // token_exchange_actor_configuration - computed: true, optional: false, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }

  // token_exchange_requester_configuration - computed: true, optional: false, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfiguration | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadata | undefined) {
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
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscovery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // authorization_server_metadata - computed: true, optional: false, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // client_authentication_configuration - computed: true, optional: false, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }

  // oauth_discovery - computed: true, optional: false, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutput | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // atlassian_configuration - computed: true, optional: false, required: false
  private _atlassianConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOutputReference(this, "atlassian_configuration");
  public get atlassianConfiguration() {
    return this._atlassianConfiguration;
  }

  // cognito_configuration - computed: true, optional: false, required: false
  private _cognitoConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOutputReference(this, "cognito_configuration");
  public get cognitoConfiguration() {
    return this._cognitoConfiguration;
  }

  // custom_configuration - computed: true, optional: false, required: false
  private _customConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOutputReference(this, "custom_configuration");
  public get customConfiguration() {
    return this._customConfiguration;
  }

  // github_configuration - computed: true, optional: false, required: false
  private _githubConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOutputReference(this, "github_configuration");
  public get githubConfiguration() {
    return this._githubConfiguration;
  }

  // google_configuration - computed: true, optional: false, required: false
  private _googleConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOutputReference(this, "google_configuration");
  public get googleConfiguration() {
    return this._googleConfiguration;
  }

  // linkedin_configuration - computed: true, optional: false, required: false
  private _linkedinConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOutputReference(this, "linkedin_configuration");
  public get linkedinConfiguration() {
    return this._linkedinConfiguration;
  }

  // microsoft_configuration - computed: true, optional: false, required: false
  private _microsoftConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOutputReference(this, "microsoft_configuration");
  public get microsoftConfiguration() {
    return this._microsoftConfiguration;
  }

  // okta_configuration - computed: true, optional: false, required: false
  private _oktaConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOutputReference(this, "okta_configuration");
  public get oktaConfiguration() {
    return this._oktaConfiguration;
  }

  // salesforce_configuration - computed: true, optional: false, required: false
  private _salesforceConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOutputReference(this, "salesforce_configuration");
  public get salesforceConfiguration() {
    return this._salesforceConfiguration;
  }

  // slack_configuration - computed: true, optional: false, required: false
  private _slackConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOutputReference(this, "slack_configuration");
  public get slackConfiguration() {
    return this._slackConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationOauthConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationOauthConfiguration | undefined) {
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
  private _encryptionConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationOutputReference(this, "encryption_configuration");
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
  private _vendorConfigurationOutput = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOutputReference(this, "vendor_configuration_output");
  public get vendorConfigurationOutput() {
    return this._vendorConfigurationOutput;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfiguration {
}

export function credentialbrokerCredentialProviderProviderConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class CredentialbrokerCredentialProviderProviderConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // api_key_configuration - computed: true, optional: false, required: false
  private _apiKeyConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationApiKeyConfigurationOutputReference(this, "api_key_configuration");
  public get apiKeyConfiguration() {
    return this._apiKeyConfiguration;
  }

  // oauth_configuration - computed: true, optional: false, required: false
  private _oauthConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOauthConfigurationOutputReference(this, "oauth_configuration");
  public get oauthConfiguration() {
    return this._oauthConfiguration;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput {
  /**
  * An API key a credential provider presents to a third party. Write-only on the control plane:
  * supply it when creating or updating a provider and the service stores it in AWS Secrets
  * Manager, where reads return only the ARN of the secret holding it.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#api_key CredentialbrokerCredentialProvider#api_key}
  */
  readonly apiKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#api_key_secret_reference CredentialbrokerCredentialProvider#api_key_secret_reference}
  */
  readonly apiKeySecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_key: cdktn.stringToTerraform(struct!.apiKey),
    api_key_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceToTerraform(struct!.apiKeySecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_key: {
      value: cdktn.stringToHclTerraform(struct!.apiKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    api_key_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceToHclTerraform(struct!.apiKeySecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiKey = this._apiKey;
    }
    if (this._apiKeySecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiKeySecretReference = this._apiKeySecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._apiKey = undefined;
      this._apiKeySecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._apiKey = value.apiKey;
      this._apiKeySecretReference.internalValue = value.apiKeySecretReference;
    }
  }

  // api_key - computed: true, optional: true, required: false
  private _apiKey?: string; 
  public get apiKey() {
    return this.getStringAttribute('api_key');
  }
  public set apiKey(value: string) {
    this._apiKey = value;
  }
  public resetApiKey() {
    this._apiKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiKeyInput() {
    return this._apiKey;
  }

  // api_key_secret_reference - computed: true, optional: true, required: false
  private _apiKeySecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReferenceOutputReference(this, "api_key_secret_reference");
  public get apiKeySecretReference() {
    return this._apiKeySecretReference;
  }
  public putApiKeySecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputApiKeySecretReference) {
    this._apiKeySecretReference.internalValue = value;
  }
  public resetApiKeySecretReference() {
    this._apiKeySecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiKeySecretReferenceInput() {
    return this._apiKeySecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#api_key_secret_input CredentialbrokerCredentialProvider#api_key_secret_input}
  */
  readonly apiKeySecretInput?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_key_secret_input: credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputToTerraform(struct!.apiKeySecretInput),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_key_secret_input: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputToHclTerraform(struct!.apiKeySecretInput),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiKeySecretInput?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiKeySecretInput = this._apiKeySecretInput?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._apiKeySecretInput.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._apiKeySecretInput.internalValue = value.apiKeySecretInput;
    }
  }

  // api_key_secret_input - computed: true, optional: true, required: false
  private _apiKeySecretInput = new CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInputOutputReference(this, "api_key_secret_input");
  public get apiKeySecretInput() {
    return this._apiKeySecretInput;
  }
  public putApiKeySecretInput(value: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationApiKeySecretInput) {
    this._apiKeySecretInput.internalValue = value;
  }
  public resetApiKeySecretInput() {
    this._apiKeySecretInput.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiKeySecretInputInput() {
    return this._apiKeySecretInput.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#kms_key_identifier CredentialbrokerCredentialProvider#kms_key_identifier}
  */
  readonly kmsKeyIdentifier?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    kms_key_identifier: cdktn.stringToTerraform(struct!.kmsKeyIdentifier),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    kms_key_identifier: {
      value: cdktn.stringToHclTerraform(struct!.kmsKeyIdentifier),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._kmsKeyIdentifier !== undefined) {
      hasAnyValues = true;
      internalValueResult.kmsKeyIdentifier = this._kmsKeyIdentifier;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._kmsKeyIdentifier = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._kmsKeyIdentifier = value.kmsKeyIdentifier;
    }
  }

  // kms_key_identifier - computed: true, optional: true, required: false
  private _kmsKeyIdentifier?: string; 
  public get kmsKeyIdentifier() {
    return this.getStringAttribute('kms_key_identifier');
  }
  public set kmsKeyIdentifier(value: string) {
    this._kmsKeyIdentifier = value;
  }
  public resetKmsKeyIdentifier() {
    this._kmsKeyIdentifier = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kmsKeyIdentifierInput() {
    return this._kmsKeyIdentifier;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#customer_managed CredentialbrokerCredentialProvider#customer_managed}
  */
  readonly customerManaged?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#inherit_from_pool CredentialbrokerCredentialProvider#inherit_from_pool}
  */
  readonly inheritFromPool?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    customer_managed: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedToTerraform(struct!.customerManaged),
    inherit_from_pool: cdktn.stringToTerraform(struct!.inheritFromPool),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    customer_managed: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedToHclTerraform(struct!.customerManaged),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged",
    },
    inherit_from_pool: {
      value: cdktn.stringToHclTerraform(struct!.inheritFromPool),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._customerManaged?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.customerManaged = this._customerManaged?.internalValue;
    }
    if (this._inheritFromPool !== undefined) {
      hasAnyValues = true;
      internalValueResult.inheritFromPool = this._inheritFromPool;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._customerManaged.internalValue = undefined;
      this._inheritFromPool = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._customerManaged.internalValue = value.customerManaged;
      this._inheritFromPool = value.inheritFromPool;
    }
  }

  // customer_managed - computed: true, optional: true, required: false
  private _customerManaged = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedOutputReference(this, "customer_managed");
  public get customerManaged() {
    return this._customerManaged;
  }
  public putCustomerManaged(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManaged) {
    this._customerManaged.internalValue = value;
  }
  public resetCustomerManaged() {
    this._customerManaged.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customerManagedInput() {
    return this._customerManaged.internalValue;
  }

  // inherit_from_pool - computed: true, optional: true, required: false
  private _inheritFromPool?: string; 
  public get inheritFromPool() {
    return this.getStringAttribute('inherit_from_pool');
  }
  public set inheritFromPool(value: string) {
    this._inheritFromPool = value;
  }
  public resetInheritFromPool() {
    this._inheritFromPool = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get inheritFromPoolInput() {
    return this._inheritFromPool;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
  /**
  * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
  * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
  * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
  * credential provider identifier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CredentialbrokerCredentialProvider#credential_provider}
  */
  readonly credentialProvider?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CredentialbrokerCredentialProvider#credential_provider_self}
  */
  readonly credentialProviderSelf?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CredentialbrokerCredentialProvider#iam_identity_center}
  */
  readonly iamIdentityCenter?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
    credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
    iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    credential_provider: {
      value: cdktn.stringToHclTerraform(struct!.credentialProvider),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    credential_provider_self: {
      value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    iam_identity_center: {
      value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._credentialProvider !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProvider = this._credentialProvider;
    }
    if (this._credentialProviderSelf !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
    }
    if (this._iamIdentityCenter !== undefined) {
      hasAnyValues = true;
      internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._credentialProvider = undefined;
      this._credentialProviderSelf = undefined;
      this._iamIdentityCenter = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._credentialProvider = value.credentialProvider;
      this._credentialProviderSelf = value.credentialProviderSelf;
      this._iamIdentityCenter = value.iamIdentityCenter;
    }
  }

  // credential_provider - computed: true, optional: true, required: false
  private _credentialProvider?: string; 
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }
  public set credentialProvider(value: string) {
    this._credentialProvider = value;
  }
  public resetCredentialProvider() {
    this._credentialProvider = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderInput() {
    return this._credentialProvider;
  }

  // credential_provider_self - computed: true, optional: true, required: false
  private _credentialProviderSelf?: string; 
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }
  public set credentialProviderSelf(value: string) {
    this._credentialProviderSelf = value;
  }
  public resetCredentialProviderSelf() {
    this._credentialProviderSelf = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderSelfInput() {
    return this._credentialProviderSelf;
  }

  // iam_identity_center - computed: true, optional: true, required: false
  private _iamIdentityCenter?: string; 
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
  public set iamIdentityCenter(value: string) {
    this._iamIdentityCenter = value;
  }
  public resetIamIdentityCenter() {
    this._iamIdentityCenter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get iamIdentityCenterInput() {
    return this._iamIdentityCenter;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CredentialbrokerCredentialProvider#actor_token_content}
  */
  readonly actorTokenContent?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CredentialbrokerCredentialProvider#actor_token_scopes}
  */
  readonly actorTokenScopes?: string[];
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
    actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    actor_token_content: {
      value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    actor_token_scopes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._actorTokenContent !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenContent = this._actorTokenContent;
    }
    if (this._actorTokenScopes !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenScopes = this._actorTokenScopes;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._actorTokenContent = undefined;
      this._actorTokenScopes = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._actorTokenContent = value.actorTokenContent;
      this._actorTokenScopes = value.actorTokenScopes;
    }
  }

  // actor_token_content - computed: true, optional: true, required: false
  private _actorTokenContent?: string; 
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }
  public set actorTokenContent(value: string) {
    this._actorTokenContent = value;
  }
  public resetActorTokenContent() {
    this._actorTokenContent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenContentInput() {
    return this._actorTokenContent;
  }

  // actor_token_scopes - computed: true, optional: true, required: false
  private _actorTokenScopes?: string[]; 
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
  public set actorTokenScopes(value: string[]) {
    this._actorTokenScopes = value;
  }
  public resetActorTokenScopes() {
    this._actorTokenScopes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenScopesInput() {
    return this._actorTokenScopes;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CredentialbrokerCredentialProvider#no_client}
  */
  readonly noClient?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CredentialbrokerCredentialProvider#requester_client_authentication_configuration}
  */
  readonly requesterClientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    no_client: cdktn.stringToTerraform(struct!.noClient),
    requester_client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct!.requesterClientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    no_client: {
      value: cdktn.stringToHclTerraform(struct!.noClient),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    requester_client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._noClient !== undefined) {
      hasAnyValues = true;
      internalValueResult.noClient = this._noClient;
    }
    if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._noClient = undefined;
      this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._noClient = value.noClient;
      this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
    }
  }

  // no_client - computed: true, optional: true, required: false
  private _noClient?: string; 
  public get noClient() {
    return this.getStringAttribute('no_client');
  }
  public set noClient(value: string) {
    this._noClient = value;
  }
  public resetNoClient() {
    this._noClient = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noClientInput() {
    return this._noClient;
  }

  // requester_client_authentication_configuration - computed: true, optional: true, required: false
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
  public putRequesterClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration) {
    this._requesterClientAuthenticationConfiguration.internalValue = value;
  }
  public resetRequesterClientAuthenticationConfiguration() {
    this._requesterClientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requesterClientAuthenticationConfigurationInput() {
    return this._requesterClientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CredentialbrokerCredentialProvider#subject_token_source}
  */
  readonly subjectTokenSource?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CredentialbrokerCredentialProvider#token_exchange_actor_configuration}
  */
  readonly tokenExchangeActorConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CredentialbrokerCredentialProvider#token_exchange_requester_configuration}
  */
  readonly tokenExchangeRequesterConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    subject_token_source: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct!.subjectTokenSource),
    token_exchange_actor_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct!.tokenExchangeActorConfiguration),
    token_exchange_requester_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct!.tokenExchangeRequesterConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    subject_token_source: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct!.subjectTokenSource),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource",
    },
    token_exchange_actor_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct!.tokenExchangeActorConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration",
    },
    token_exchange_requester_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._subjectTokenSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
    }
    if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
    }
    if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = undefined;
      this._tokenExchangeActorConfiguration.internalValue = undefined;
      this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = value.subjectTokenSource;
      this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
      this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
    }
  }

  // subject_token_source - computed: true, optional: true, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }
  public putSubjectTokenSource(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource) {
    this._subjectTokenSource.internalValue = value;
  }
  public resetSubjectTokenSource() {
    this._subjectTokenSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectTokenSourceInput() {
    return this._subjectTokenSource.internalValue;
  }

  // token_exchange_actor_configuration - computed: true, optional: true, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }
  public putTokenExchangeActorConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration) {
    this._tokenExchangeActorConfiguration.internalValue = value;
  }
  public resetTokenExchangeActorConfiguration() {
    this._tokenExchangeActorConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeActorConfigurationInput() {
    return this._tokenExchangeActorConfiguration.internalValue;
  }

  // token_exchange_requester_configuration - computed: true, optional: true, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
  public putTokenExchangeRequesterConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration) {
    this._tokenExchangeRequesterConfiguration.internalValue = value;
  }
  public resetTokenExchangeRequesterConfiguration() {
    this._tokenExchangeRequesterConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeRequesterConfigurationInput() {
    return this._tokenExchangeRequesterConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#cognito_region CredentialbrokerCredentialProvider#cognito_region}
  */
  readonly cognitoRegion?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CredentialbrokerCredentialProvider#on_behalf_of_token_exchange_configuration}
  */
  readonly onBehalfOfTokenExchangeConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#user_pool_id CredentialbrokerCredentialProvider#user_pool_id}
  */
  readonly userPoolId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
    cognito_region: cdktn.stringToTerraform(struct!.cognitoRegion),
    on_behalf_of_token_exchange_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
    user_pool_id: cdktn.stringToTerraform(struct!.userPoolId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration",
    },
    cognito_region: {
      value: cdktn.stringToHclTerraform(struct!.cognitoRegion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    on_behalf_of_token_exchange_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration",
    },
    user_pool_id: {
      value: cdktn.stringToHclTerraform(struct!.userPoolId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    if (this._cognitoRegion !== undefined) {
      hasAnyValues = true;
      internalValueResult.cognitoRegion = this._cognitoRegion;
    }
    if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
    }
    if (this._userPoolId !== undefined) {
      hasAnyValues = true;
      internalValueResult.userPoolId = this._userPoolId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
      this._cognitoRegion = undefined;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
      this._userPoolId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
      this._cognitoRegion = value.cognitoRegion;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
      this._userPoolId = value.userPoolId;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }

  // cognito_region - computed: true, optional: true, required: false
  private _cognitoRegion?: string; 
  public get cognitoRegion() {
    return this.getStringAttribute('cognito_region');
  }
  public set cognitoRegion(value: string) {
    this._cognitoRegion = value;
  }
  public resetCognitoRegion() {
    this._cognitoRegion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cognitoRegionInput() {
    return this._cognitoRegion;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
  public putOnBehalfOfTokenExchangeConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfiguration) {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
  }
  public resetOnBehalfOfTokenExchangeConfiguration() {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get onBehalfOfTokenExchangeConfigurationInput() {
    return this._onBehalfOfTokenExchangeConfiguration.internalValue;
  }

  // user_pool_id - computed: true, optional: true, required: false
  private _userPoolId?: string; 
  public get userPoolId() {
    return this.getStringAttribute('user_pool_id');
  }
  public set userPoolId(value: string) {
    this._userPoolId = value;
  }
  public resetUserPoolId() {
    this._userPoolId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userPoolIdInput() {
    return this._userPoolId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#authorization_endpoint CredentialbrokerCredentialProvider#authorization_endpoint}
  */
  readonly authorizationEndpoint?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#issuer CredentialbrokerCredentialProvider#issuer}
  */
  readonly issuer?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_endpoint CredentialbrokerCredentialProvider#token_endpoint}
  */
  readonly tokenEndpoint?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    authorization_endpoint: cdktn.stringToTerraform(struct!.authorizationEndpoint),
    issuer: cdktn.stringToTerraform(struct!.issuer),
    token_endpoint: cdktn.stringToTerraform(struct!.tokenEndpoint),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    authorization_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.authorizationEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    issuer: {
      value: cdktn.stringToHclTerraform(struct!.issuer),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.tokenEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authorizationEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.authorizationEndpoint = this._authorizationEndpoint;
    }
    if (this._issuer !== undefined) {
      hasAnyValues = true;
      internalValueResult.issuer = this._issuer;
    }
    if (this._tokenEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenEndpoint = this._tokenEndpoint;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._authorizationEndpoint = undefined;
      this._issuer = undefined;
      this._tokenEndpoint = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._authorizationEndpoint = value.authorizationEndpoint;
      this._issuer = value.issuer;
      this._tokenEndpoint = value.tokenEndpoint;
    }
  }

  // authorization_endpoint - computed: true, optional: true, required: false
  private _authorizationEndpoint?: string; 
  public get authorizationEndpoint() {
    return this.getStringAttribute('authorization_endpoint');
  }
  public set authorizationEndpoint(value: string) {
    this._authorizationEndpoint = value;
  }
  public resetAuthorizationEndpoint() {
    this._authorizationEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authorizationEndpointInput() {
    return this._authorizationEndpoint;
  }

  // issuer - computed: true, optional: true, required: false
  private _issuer?: string; 
  public get issuer() {
    return this.getStringAttribute('issuer');
  }
  public set issuer(value: string) {
    this._issuer = value;
  }
  public resetIssuer() {
    this._issuer = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get issuerInput() {
    return this._issuer;
  }

  // token_endpoint - computed: true, optional: true, required: false
  private _tokenEndpoint?: string; 
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
  public set tokenEndpoint(value: string) {
    this._tokenEndpoint = value;
  }
  public resetTokenEndpoint() {
    this._tokenEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenEndpointInput() {
    return this._tokenEndpoint;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#authorization_server_metadata CredentialbrokerCredentialProvider#authorization_server_metadata}
  */
  readonly authorizationServerMetadata?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#discovery_url CredentialbrokerCredentialProvider#discovery_url}
  */
  readonly discoveryUrl?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    authorization_server_metadata: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToTerraform(struct!.authorizationServerMetadata),
    discovery_url: cdktn.stringToTerraform(struct!.discoveryUrl),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    authorization_server_metadata: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataToHclTerraform(struct!.authorizationServerMetadata),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata",
    },
    discovery_url: {
      value: cdktn.stringToHclTerraform(struct!.discoveryUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authorizationServerMetadata?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authorizationServerMetadata = this._authorizationServerMetadata?.internalValue;
    }
    if (this._discoveryUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.discoveryUrl = this._discoveryUrl;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._authorizationServerMetadata.internalValue = undefined;
      this._discoveryUrl = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._authorizationServerMetadata.internalValue = value.authorizationServerMetadata;
      this._discoveryUrl = value.discoveryUrl;
    }
  }

  // authorization_server_metadata - computed: true, optional: true, required: false
  private _authorizationServerMetadata = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataOutputReference(this, "authorization_server_metadata");
  public get authorizationServerMetadata() {
    return this._authorizationServerMetadata;
  }
  public putAuthorizationServerMetadata(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadata) {
    this._authorizationServerMetadata.internalValue = value;
  }
  public resetAuthorizationServerMetadata() {
    this._authorizationServerMetadata.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authorizationServerMetadataInput() {
    return this._authorizationServerMetadata.internalValue;
  }

  // discovery_url - computed: true, optional: true, required: false
  private _discoveryUrl?: string; 
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
  }
  public set discoveryUrl(value: string) {
    this._discoveryUrl = value;
  }
  public resetDiscoveryUrl() {
    this._discoveryUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get discoveryUrlInput() {
    return this._discoveryUrl;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
  /**
  * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
  * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
  * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
  * credential provider identifier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CredentialbrokerCredentialProvider#credential_provider}
  */
  readonly credentialProvider?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CredentialbrokerCredentialProvider#credential_provider_self}
  */
  readonly credentialProviderSelf?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CredentialbrokerCredentialProvider#iam_identity_center}
  */
  readonly iamIdentityCenter?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
    credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
    iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    credential_provider: {
      value: cdktn.stringToHclTerraform(struct!.credentialProvider),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    credential_provider_self: {
      value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    iam_identity_center: {
      value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._credentialProvider !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProvider = this._credentialProvider;
    }
    if (this._credentialProviderSelf !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
    }
    if (this._iamIdentityCenter !== undefined) {
      hasAnyValues = true;
      internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._credentialProvider = undefined;
      this._credentialProviderSelf = undefined;
      this._iamIdentityCenter = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._credentialProvider = value.credentialProvider;
      this._credentialProviderSelf = value.credentialProviderSelf;
      this._iamIdentityCenter = value.iamIdentityCenter;
    }
  }

  // credential_provider - computed: true, optional: true, required: false
  private _credentialProvider?: string; 
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }
  public set credentialProvider(value: string) {
    this._credentialProvider = value;
  }
  public resetCredentialProvider() {
    this._credentialProvider = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderInput() {
    return this._credentialProvider;
  }

  // credential_provider_self - computed: true, optional: true, required: false
  private _credentialProviderSelf?: string; 
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }
  public set credentialProviderSelf(value: string) {
    this._credentialProviderSelf = value;
  }
  public resetCredentialProviderSelf() {
    this._credentialProviderSelf = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderSelfInput() {
    return this._credentialProviderSelf;
  }

  // iam_identity_center - computed: true, optional: true, required: false
  private _iamIdentityCenter?: string; 
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
  public set iamIdentityCenter(value: string) {
    this._iamIdentityCenter = value;
  }
  public resetIamIdentityCenter() {
    this._iamIdentityCenter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get iamIdentityCenterInput() {
    return this._iamIdentityCenter;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CredentialbrokerCredentialProvider#actor_token_content}
  */
  readonly actorTokenContent?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CredentialbrokerCredentialProvider#actor_token_scopes}
  */
  readonly actorTokenScopes?: string[];
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
    actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    actor_token_content: {
      value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    actor_token_scopes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._actorTokenContent !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenContent = this._actorTokenContent;
    }
    if (this._actorTokenScopes !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenScopes = this._actorTokenScopes;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._actorTokenContent = undefined;
      this._actorTokenScopes = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._actorTokenContent = value.actorTokenContent;
      this._actorTokenScopes = value.actorTokenScopes;
    }
  }

  // actor_token_content - computed: true, optional: true, required: false
  private _actorTokenContent?: string; 
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }
  public set actorTokenContent(value: string) {
    this._actorTokenContent = value;
  }
  public resetActorTokenContent() {
    this._actorTokenContent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenContentInput() {
    return this._actorTokenContent;
  }

  // actor_token_scopes - computed: true, optional: true, required: false
  private _actorTokenScopes?: string[]; 
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
  public set actorTokenScopes(value: string[]) {
    this._actorTokenScopes = value;
  }
  public resetActorTokenScopes() {
    this._actorTokenScopes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenScopesInput() {
    return this._actorTokenScopes;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CredentialbrokerCredentialProvider#no_client}
  */
  readonly noClient?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CredentialbrokerCredentialProvider#requester_client_authentication_configuration}
  */
  readonly requesterClientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    no_client: cdktn.stringToTerraform(struct!.noClient),
    requester_client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct!.requesterClientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    no_client: {
      value: cdktn.stringToHclTerraform(struct!.noClient),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    requester_client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._noClient !== undefined) {
      hasAnyValues = true;
      internalValueResult.noClient = this._noClient;
    }
    if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._noClient = undefined;
      this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._noClient = value.noClient;
      this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
    }
  }

  // no_client - computed: true, optional: true, required: false
  private _noClient?: string; 
  public get noClient() {
    return this.getStringAttribute('no_client');
  }
  public set noClient(value: string) {
    this._noClient = value;
  }
  public resetNoClient() {
    this._noClient = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noClientInput() {
    return this._noClient;
  }

  // requester_client_authentication_configuration - computed: true, optional: true, required: false
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
  public putRequesterClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration) {
    this._requesterClientAuthenticationConfiguration.internalValue = value;
  }
  public resetRequesterClientAuthenticationConfiguration() {
    this._requesterClientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requesterClientAuthenticationConfigurationInput() {
    return this._requesterClientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CredentialbrokerCredentialProvider#subject_token_source}
  */
  readonly subjectTokenSource?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CredentialbrokerCredentialProvider#token_exchange_actor_configuration}
  */
  readonly tokenExchangeActorConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CredentialbrokerCredentialProvider#token_exchange_requester_configuration}
  */
  readonly tokenExchangeRequesterConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    subject_token_source: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct!.subjectTokenSource),
    token_exchange_actor_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct!.tokenExchangeActorConfiguration),
    token_exchange_requester_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct!.tokenExchangeRequesterConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    subject_token_source: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct!.subjectTokenSource),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource",
    },
    token_exchange_actor_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct!.tokenExchangeActorConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration",
    },
    token_exchange_requester_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._subjectTokenSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
    }
    if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
    }
    if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = undefined;
      this._tokenExchangeActorConfiguration.internalValue = undefined;
      this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = value.subjectTokenSource;
      this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
      this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
    }
  }

  // subject_token_source - computed: true, optional: true, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }
  public putSubjectTokenSource(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource) {
    this._subjectTokenSource.internalValue = value;
  }
  public resetSubjectTokenSource() {
    this._subjectTokenSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectTokenSourceInput() {
    return this._subjectTokenSource.internalValue;
  }

  // token_exchange_actor_configuration - computed: true, optional: true, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }
  public putTokenExchangeActorConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration) {
    this._tokenExchangeActorConfiguration.internalValue = value;
  }
  public resetTokenExchangeActorConfiguration() {
    this._tokenExchangeActorConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeActorConfigurationInput() {
    return this._tokenExchangeActorConfiguration.internalValue;
  }

  // token_exchange_requester_configuration - computed: true, optional: true, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
  public putTokenExchangeRequesterConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration) {
    this._tokenExchangeRequesterConfiguration.internalValue = value;
  }
  public resetTokenExchangeRequesterConfiguration() {
    this._tokenExchangeRequesterConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeRequesterConfigurationInput() {
    return this._tokenExchangeRequesterConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#oauth_discovery CredentialbrokerCredentialProvider#oauth_discovery}
  */
  readonly oauthDiscovery?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CredentialbrokerCredentialProvider#on_behalf_of_token_exchange_configuration}
  */
  readonly onBehalfOfTokenExchangeConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
    oauth_discovery: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryToTerraform(struct!.oauthDiscovery),
    on_behalf_of_token_exchange_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration",
    },
    oauth_discovery: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryToHclTerraform(struct!.oauthDiscovery),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery",
    },
    on_behalf_of_token_exchange_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    if (this._oauthDiscovery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthDiscovery = this._oauthDiscovery?.internalValue;
    }
    if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
      this._oauthDiscovery.internalValue = undefined;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
      this._oauthDiscovery.internalValue = value.oauthDiscovery;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }

  // oauth_discovery - computed: true, optional: true, required: false
  private _oauthDiscovery = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryOutputReference(this, "oauth_discovery");
  public get oauthDiscovery() {
    return this._oauthDiscovery;
  }
  public putOauthDiscovery(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscovery) {
    this._oauthDiscovery.internalValue = value;
  }
  public resetOauthDiscovery() {
    this._oauthDiscovery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthDiscoveryInput() {
    return this._oauthDiscovery.internalValue;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
  public putOnBehalfOfTokenExchangeConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfiguration) {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
  }
  public resetOnBehalfOfTokenExchangeConfiguration() {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get onBehalfOfTokenExchangeConfigurationInput() {
    return this._onBehalfOfTokenExchangeConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
  /**
  * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
  * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
  * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
  * credential provider identifier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CredentialbrokerCredentialProvider#credential_provider}
  */
  readonly credentialProvider?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CredentialbrokerCredentialProvider#credential_provider_self}
  */
  readonly credentialProviderSelf?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CredentialbrokerCredentialProvider#iam_identity_center}
  */
  readonly iamIdentityCenter?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
    credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
    iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    credential_provider: {
      value: cdktn.stringToHclTerraform(struct!.credentialProvider),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    credential_provider_self: {
      value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    iam_identity_center: {
      value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._credentialProvider !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProvider = this._credentialProvider;
    }
    if (this._credentialProviderSelf !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
    }
    if (this._iamIdentityCenter !== undefined) {
      hasAnyValues = true;
      internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._credentialProvider = undefined;
      this._credentialProviderSelf = undefined;
      this._iamIdentityCenter = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._credentialProvider = value.credentialProvider;
      this._credentialProviderSelf = value.credentialProviderSelf;
      this._iamIdentityCenter = value.iamIdentityCenter;
    }
  }

  // credential_provider - computed: true, optional: true, required: false
  private _credentialProvider?: string; 
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }
  public set credentialProvider(value: string) {
    this._credentialProvider = value;
  }
  public resetCredentialProvider() {
    this._credentialProvider = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderInput() {
    return this._credentialProvider;
  }

  // credential_provider_self - computed: true, optional: true, required: false
  private _credentialProviderSelf?: string; 
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }
  public set credentialProviderSelf(value: string) {
    this._credentialProviderSelf = value;
  }
  public resetCredentialProviderSelf() {
    this._credentialProviderSelf = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderSelfInput() {
    return this._credentialProviderSelf;
  }

  // iam_identity_center - computed: true, optional: true, required: false
  private _iamIdentityCenter?: string; 
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
  public set iamIdentityCenter(value: string) {
    this._iamIdentityCenter = value;
  }
  public resetIamIdentityCenter() {
    this._iamIdentityCenter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get iamIdentityCenterInput() {
    return this._iamIdentityCenter;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CredentialbrokerCredentialProvider#actor_token_content}
  */
  readonly actorTokenContent?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CredentialbrokerCredentialProvider#actor_token_scopes}
  */
  readonly actorTokenScopes?: string[];
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
    actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    actor_token_content: {
      value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    actor_token_scopes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._actorTokenContent !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenContent = this._actorTokenContent;
    }
    if (this._actorTokenScopes !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenScopes = this._actorTokenScopes;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._actorTokenContent = undefined;
      this._actorTokenScopes = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._actorTokenContent = value.actorTokenContent;
      this._actorTokenScopes = value.actorTokenScopes;
    }
  }

  // actor_token_content - computed: true, optional: true, required: false
  private _actorTokenContent?: string; 
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }
  public set actorTokenContent(value: string) {
    this._actorTokenContent = value;
  }
  public resetActorTokenContent() {
    this._actorTokenContent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenContentInput() {
    return this._actorTokenContent;
  }

  // actor_token_scopes - computed: true, optional: true, required: false
  private _actorTokenScopes?: string[]; 
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
  public set actorTokenScopes(value: string[]) {
    this._actorTokenScopes = value;
  }
  public resetActorTokenScopes() {
    this._actorTokenScopes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenScopesInput() {
    return this._actorTokenScopes;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CredentialbrokerCredentialProvider#no_client}
  */
  readonly noClient?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CredentialbrokerCredentialProvider#requester_client_authentication_configuration}
  */
  readonly requesterClientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    no_client: cdktn.stringToTerraform(struct!.noClient),
    requester_client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct!.requesterClientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    no_client: {
      value: cdktn.stringToHclTerraform(struct!.noClient),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    requester_client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._noClient !== undefined) {
      hasAnyValues = true;
      internalValueResult.noClient = this._noClient;
    }
    if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._noClient = undefined;
      this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._noClient = value.noClient;
      this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
    }
  }

  // no_client - computed: true, optional: true, required: false
  private _noClient?: string; 
  public get noClient() {
    return this.getStringAttribute('no_client');
  }
  public set noClient(value: string) {
    this._noClient = value;
  }
  public resetNoClient() {
    this._noClient = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noClientInput() {
    return this._noClient;
  }

  // requester_client_authentication_configuration - computed: true, optional: true, required: false
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
  public putRequesterClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration) {
    this._requesterClientAuthenticationConfiguration.internalValue = value;
  }
  public resetRequesterClientAuthenticationConfiguration() {
    this._requesterClientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requesterClientAuthenticationConfigurationInput() {
    return this._requesterClientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CredentialbrokerCredentialProvider#subject_token_source}
  */
  readonly subjectTokenSource?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CredentialbrokerCredentialProvider#token_exchange_actor_configuration}
  */
  readonly tokenExchangeActorConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CredentialbrokerCredentialProvider#token_exchange_requester_configuration}
  */
  readonly tokenExchangeRequesterConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    subject_token_source: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct!.subjectTokenSource),
    token_exchange_actor_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct!.tokenExchangeActorConfiguration),
    token_exchange_requester_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct!.tokenExchangeRequesterConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    subject_token_source: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct!.subjectTokenSource),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource",
    },
    token_exchange_actor_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct!.tokenExchangeActorConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration",
    },
    token_exchange_requester_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._subjectTokenSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
    }
    if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
    }
    if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = undefined;
      this._tokenExchangeActorConfiguration.internalValue = undefined;
      this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = value.subjectTokenSource;
      this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
      this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
    }
  }

  // subject_token_source - computed: true, optional: true, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }
  public putSubjectTokenSource(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource) {
    this._subjectTokenSource.internalValue = value;
  }
  public resetSubjectTokenSource() {
    this._subjectTokenSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectTokenSourceInput() {
    return this._subjectTokenSource.internalValue;
  }

  // token_exchange_actor_configuration - computed: true, optional: true, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }
  public putTokenExchangeActorConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration) {
    this._tokenExchangeActorConfiguration.internalValue = value;
  }
  public resetTokenExchangeActorConfiguration() {
    this._tokenExchangeActorConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeActorConfigurationInput() {
    return this._tokenExchangeActorConfiguration.internalValue;
  }

  // token_exchange_requester_configuration - computed: true, optional: true, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
  public putTokenExchangeRequesterConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration) {
    this._tokenExchangeRequesterConfiguration.internalValue = value;
  }
  public resetTokenExchangeRequesterConfiguration() {
    this._tokenExchangeRequesterConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeRequesterConfigurationInput() {
    return this._tokenExchangeRequesterConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CredentialbrokerCredentialProvider#on_behalf_of_token_exchange_configuration}
  */
  readonly onBehalfOfTokenExchangeConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#tenant_id CredentialbrokerCredentialProvider#tenant_id}
  */
  readonly tenantId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
    on_behalf_of_token_exchange_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration",
    },
    on_behalf_of_token_exchange_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
      this._tenantId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
      this._tenantId = value.tenantId;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
  public putOnBehalfOfTokenExchangeConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfiguration) {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
  }
  public resetOnBehalfOfTokenExchangeConfiguration() {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get onBehalfOfTokenExchangeConfigurationInput() {
    return this._onBehalfOfTokenExchangeConfiguration.internalValue;
  }

  // tenant_id - computed: true, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
  /**
  * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
  * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
  * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
  * credential provider identifier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CredentialbrokerCredentialProvider#credential_provider}
  */
  readonly credentialProvider?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CredentialbrokerCredentialProvider#credential_provider_self}
  */
  readonly credentialProviderSelf?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CredentialbrokerCredentialProvider#iam_identity_center}
  */
  readonly iamIdentityCenter?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
    credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
    iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    credential_provider: {
      value: cdktn.stringToHclTerraform(struct!.credentialProvider),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    credential_provider_self: {
      value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    iam_identity_center: {
      value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._credentialProvider !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProvider = this._credentialProvider;
    }
    if (this._credentialProviderSelf !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
    }
    if (this._iamIdentityCenter !== undefined) {
      hasAnyValues = true;
      internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._credentialProvider = undefined;
      this._credentialProviderSelf = undefined;
      this._iamIdentityCenter = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._credentialProvider = value.credentialProvider;
      this._credentialProviderSelf = value.credentialProviderSelf;
      this._iamIdentityCenter = value.iamIdentityCenter;
    }
  }

  // credential_provider - computed: true, optional: true, required: false
  private _credentialProvider?: string; 
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }
  public set credentialProvider(value: string) {
    this._credentialProvider = value;
  }
  public resetCredentialProvider() {
    this._credentialProvider = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderInput() {
    return this._credentialProvider;
  }

  // credential_provider_self - computed: true, optional: true, required: false
  private _credentialProviderSelf?: string; 
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }
  public set credentialProviderSelf(value: string) {
    this._credentialProviderSelf = value;
  }
  public resetCredentialProviderSelf() {
    this._credentialProviderSelf = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderSelfInput() {
    return this._credentialProviderSelf;
  }

  // iam_identity_center - computed: true, optional: true, required: false
  private _iamIdentityCenter?: string; 
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
  public set iamIdentityCenter(value: string) {
    this._iamIdentityCenter = value;
  }
  public resetIamIdentityCenter() {
    this._iamIdentityCenter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get iamIdentityCenterInput() {
    return this._iamIdentityCenter;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CredentialbrokerCredentialProvider#actor_token_content}
  */
  readonly actorTokenContent?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CredentialbrokerCredentialProvider#actor_token_scopes}
  */
  readonly actorTokenScopes?: string[];
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
    actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    actor_token_content: {
      value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    actor_token_scopes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._actorTokenContent !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenContent = this._actorTokenContent;
    }
    if (this._actorTokenScopes !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenScopes = this._actorTokenScopes;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._actorTokenContent = undefined;
      this._actorTokenScopes = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._actorTokenContent = value.actorTokenContent;
      this._actorTokenScopes = value.actorTokenScopes;
    }
  }

  // actor_token_content - computed: true, optional: true, required: false
  private _actorTokenContent?: string; 
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }
  public set actorTokenContent(value: string) {
    this._actorTokenContent = value;
  }
  public resetActorTokenContent() {
    this._actorTokenContent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenContentInput() {
    return this._actorTokenContent;
  }

  // actor_token_scopes - computed: true, optional: true, required: false
  private _actorTokenScopes?: string[]; 
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
  public set actorTokenScopes(value: string[]) {
    this._actorTokenScopes = value;
  }
  public resetActorTokenScopes() {
    this._actorTokenScopes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenScopesInput() {
    return this._actorTokenScopes;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CredentialbrokerCredentialProvider#no_client}
  */
  readonly noClient?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CredentialbrokerCredentialProvider#requester_client_authentication_configuration}
  */
  readonly requesterClientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    no_client: cdktn.stringToTerraform(struct!.noClient),
    requester_client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct!.requesterClientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    no_client: {
      value: cdktn.stringToHclTerraform(struct!.noClient),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    requester_client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._noClient !== undefined) {
      hasAnyValues = true;
      internalValueResult.noClient = this._noClient;
    }
    if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._noClient = undefined;
      this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._noClient = value.noClient;
      this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
    }
  }

  // no_client - computed: true, optional: true, required: false
  private _noClient?: string; 
  public get noClient() {
    return this.getStringAttribute('no_client');
  }
  public set noClient(value: string) {
    this._noClient = value;
  }
  public resetNoClient() {
    this._noClient = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noClientInput() {
    return this._noClient;
  }

  // requester_client_authentication_configuration - computed: true, optional: true, required: false
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
  public putRequesterClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration) {
    this._requesterClientAuthenticationConfiguration.internalValue = value;
  }
  public resetRequesterClientAuthenticationConfiguration() {
    this._requesterClientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requesterClientAuthenticationConfigurationInput() {
    return this._requesterClientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CredentialbrokerCredentialProvider#subject_token_source}
  */
  readonly subjectTokenSource?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CredentialbrokerCredentialProvider#token_exchange_actor_configuration}
  */
  readonly tokenExchangeActorConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CredentialbrokerCredentialProvider#token_exchange_requester_configuration}
  */
  readonly tokenExchangeRequesterConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    subject_token_source: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct!.subjectTokenSource),
    token_exchange_actor_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct!.tokenExchangeActorConfiguration),
    token_exchange_requester_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct!.tokenExchangeRequesterConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    subject_token_source: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct!.subjectTokenSource),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource",
    },
    token_exchange_actor_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct!.tokenExchangeActorConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration",
    },
    token_exchange_requester_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._subjectTokenSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
    }
    if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
    }
    if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = undefined;
      this._tokenExchangeActorConfiguration.internalValue = undefined;
      this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = value.subjectTokenSource;
      this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
      this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
    }
  }

  // subject_token_source - computed: true, optional: true, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }
  public putSubjectTokenSource(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource) {
    this._subjectTokenSource.internalValue = value;
  }
  public resetSubjectTokenSource() {
    this._subjectTokenSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectTokenSourceInput() {
    return this._subjectTokenSource.internalValue;
  }

  // token_exchange_actor_configuration - computed: true, optional: true, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }
  public putTokenExchangeActorConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration) {
    this._tokenExchangeActorConfiguration.internalValue = value;
  }
  public resetTokenExchangeActorConfiguration() {
    this._tokenExchangeActorConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeActorConfigurationInput() {
    return this._tokenExchangeActorConfiguration.internalValue;
  }

  // token_exchange_requester_configuration - computed: true, optional: true, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
  public putTokenExchangeRequesterConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration) {
    this._tokenExchangeRequesterConfiguration.internalValue = value;
  }
  public resetTokenExchangeRequesterConfiguration() {
    this._tokenExchangeRequesterConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeRequesterConfigurationInput() {
    return this._tokenExchangeRequesterConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#okta_domain CredentialbrokerCredentialProvider#okta_domain}
  */
  readonly oktaDomain?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CredentialbrokerCredentialProvider#on_behalf_of_token_exchange_configuration}
  */
  readonly onBehalfOfTokenExchangeConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
    okta_domain: cdktn.stringToTerraform(struct!.oktaDomain),
    on_behalf_of_token_exchange_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration",
    },
    okta_domain: {
      value: cdktn.stringToHclTerraform(struct!.oktaDomain),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    on_behalf_of_token_exchange_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    if (this._oktaDomain !== undefined) {
      hasAnyValues = true;
      internalValueResult.oktaDomain = this._oktaDomain;
    }
    if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
      this._oktaDomain = undefined;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
      this._oktaDomain = value.oktaDomain;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }

  // okta_domain - computed: true, optional: true, required: false
  private _oktaDomain?: string; 
  public get oktaDomain() {
    return this.getStringAttribute('okta_domain');
  }
  public set oktaDomain(value: string) {
    this._oktaDomain = value;
  }
  public resetOktaDomain() {
    this._oktaDomain = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oktaDomainInput() {
    return this._oktaDomain;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
  public putOnBehalfOfTokenExchangeConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfiguration) {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
  }
  public resetOnBehalfOfTokenExchangeConfiguration() {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get onBehalfOfTokenExchangeConfigurationInput() {
    return this._onBehalfOfTokenExchangeConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource {
  /**
  * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
  * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
  * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
  * credential provider identifier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CredentialbrokerCredentialProvider#credential_provider}
  */
  readonly credentialProvider?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CredentialbrokerCredentialProvider#credential_provider_self}
  */
  readonly credentialProviderSelf?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CredentialbrokerCredentialProvider#iam_identity_center}
  */
  readonly iamIdentityCenter?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
    credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
    iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    credential_provider: {
      value: cdktn.stringToHclTerraform(struct!.credentialProvider),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    credential_provider_self: {
      value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    iam_identity_center: {
      value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._credentialProvider !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProvider = this._credentialProvider;
    }
    if (this._credentialProviderSelf !== undefined) {
      hasAnyValues = true;
      internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
    }
    if (this._iamIdentityCenter !== undefined) {
      hasAnyValues = true;
      internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._credentialProvider = undefined;
      this._credentialProviderSelf = undefined;
      this._iamIdentityCenter = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._credentialProvider = value.credentialProvider;
      this._credentialProviderSelf = value.credentialProviderSelf;
      this._iamIdentityCenter = value.iamIdentityCenter;
    }
  }

  // credential_provider - computed: true, optional: true, required: false
  private _credentialProvider?: string; 
  public get credentialProvider() {
    return this.getStringAttribute('credential_provider');
  }
  public set credentialProvider(value: string) {
    this._credentialProvider = value;
  }
  public resetCredentialProvider() {
    this._credentialProvider = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderInput() {
    return this._credentialProvider;
  }

  // credential_provider_self - computed: true, optional: true, required: false
  private _credentialProviderSelf?: string; 
  public get credentialProviderSelf() {
    return this.getStringAttribute('credential_provider_self');
  }
  public set credentialProviderSelf(value: string) {
    this._credentialProviderSelf = value;
  }
  public resetCredentialProviderSelf() {
    this._credentialProviderSelf = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderSelfInput() {
    return this._credentialProviderSelf;
  }

  // iam_identity_center - computed: true, optional: true, required: false
  private _iamIdentityCenter?: string; 
  public get iamIdentityCenter() {
    return this.getStringAttribute('iam_identity_center');
  }
  public set iamIdentityCenter(value: string) {
    this._iamIdentityCenter = value;
  }
  public resetIamIdentityCenter() {
    this._iamIdentityCenter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get iamIdentityCenterInput() {
    return this._iamIdentityCenter;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CredentialbrokerCredentialProvider#actor_token_content}
  */
  readonly actorTokenContent?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CredentialbrokerCredentialProvider#actor_token_scopes}
  */
  readonly actorTokenScopes?: string[];
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
    actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    actor_token_content: {
      value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    actor_token_scopes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._actorTokenContent !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenContent = this._actorTokenContent;
    }
    if (this._actorTokenScopes !== undefined) {
      hasAnyValues = true;
      internalValueResult.actorTokenScopes = this._actorTokenScopes;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._actorTokenContent = undefined;
      this._actorTokenScopes = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._actorTokenContent = value.actorTokenContent;
      this._actorTokenScopes = value.actorTokenScopes;
    }
  }

  // actor_token_content - computed: true, optional: true, required: false
  private _actorTokenContent?: string; 
  public get actorTokenContent() {
    return this.getStringAttribute('actor_token_content');
  }
  public set actorTokenContent(value: string) {
    this._actorTokenContent = value;
  }
  public resetActorTokenContent() {
    this._actorTokenContent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenContentInput() {
    return this._actorTokenContent;
  }

  // actor_token_scopes - computed: true, optional: true, required: false
  private _actorTokenScopes?: string[]; 
  public get actorTokenScopes() {
    return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
  }
  public set actorTokenScopes(value: string[]) {
    this._actorTokenScopes = value;
  }
  public resetActorTokenScopes() {
    this._actorTokenScopes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actorTokenScopesInput() {
    return this._actorTokenScopes;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CredentialbrokerCredentialProvider#no_client}
  */
  readonly noClient?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CredentialbrokerCredentialProvider#requester_client_authentication_configuration}
  */
  readonly requesterClientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    no_client: cdktn.stringToTerraform(struct!.noClient),
    requester_client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToTerraform(struct!.requesterClientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    no_client: {
      value: cdktn.stringToHclTerraform(struct!.noClient),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    requester_client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._noClient !== undefined) {
      hasAnyValues = true;
      internalValueResult.noClient = this._noClient;
    }
    if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._noClient = undefined;
      this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._noClient = value.noClient;
      this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
    }
  }

  // no_client - computed: true, optional: true, required: false
  private _noClient?: string; 
  public get noClient() {
    return this.getStringAttribute('no_client');
  }
  public set noClient(value: string) {
    this._noClient = value;
  }
  public resetNoClient() {
    this._noClient = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noClientInput() {
    return this._noClient;
  }

  // requester_client_authentication_configuration - computed: true, optional: true, required: false
  private _requesterClientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationOutputReference(this, "requester_client_authentication_configuration");
  public get requesterClientAuthenticationConfiguration() {
    return this._requesterClientAuthenticationConfiguration;
  }
  public putRequesterClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfiguration) {
    this._requesterClientAuthenticationConfiguration.internalValue = value;
  }
  public resetRequesterClientAuthenticationConfiguration() {
    this._requesterClientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requesterClientAuthenticationConfigurationInput() {
    return this._requesterClientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CredentialbrokerCredentialProvider#subject_token_source}
  */
  readonly subjectTokenSource?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CredentialbrokerCredentialProvider#token_exchange_actor_configuration}
  */
  readonly tokenExchangeActorConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CredentialbrokerCredentialProvider#token_exchange_requester_configuration}
  */
  readonly tokenExchangeRequesterConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    subject_token_source: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToTerraform(struct!.subjectTokenSource),
    token_exchange_actor_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToTerraform(struct!.tokenExchangeActorConfiguration),
    token_exchange_requester_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToTerraform(struct!.tokenExchangeRequesterConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    subject_token_source: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceToHclTerraform(struct!.subjectTokenSource),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource",
    },
    token_exchange_actor_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationToHclTerraform(struct!.tokenExchangeActorConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration",
    },
    token_exchange_requester_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._subjectTokenSource?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
    }
    if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
    }
    if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = undefined;
      this._tokenExchangeActorConfiguration.internalValue = undefined;
      this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._subjectTokenSource.internalValue = value.subjectTokenSource;
      this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
      this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
    }
  }

  // subject_token_source - computed: true, optional: true, required: false
  private _subjectTokenSource = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceOutputReference(this, "subject_token_source");
  public get subjectTokenSource() {
    return this._subjectTokenSource;
  }
  public putSubjectTokenSource(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSource) {
    this._subjectTokenSource.internalValue = value;
  }
  public resetSubjectTokenSource() {
    this._subjectTokenSource.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectTokenSourceInput() {
    return this._subjectTokenSource.internalValue;
  }

  // token_exchange_actor_configuration - computed: true, optional: true, required: false
  private _tokenExchangeActorConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationOutputReference(this, "token_exchange_actor_configuration");
  public get tokenExchangeActorConfiguration() {
    return this._tokenExchangeActorConfiguration;
  }
  public putTokenExchangeActorConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfiguration) {
    this._tokenExchangeActorConfiguration.internalValue = value;
  }
  public resetTokenExchangeActorConfiguration() {
    this._tokenExchangeActorConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeActorConfigurationInput() {
    return this._tokenExchangeActorConfiguration.internalValue;
  }

  // token_exchange_requester_configuration - computed: true, optional: true, required: false
  private _tokenExchangeRequesterConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationOutputReference(this, "token_exchange_requester_configuration");
  public get tokenExchangeRequesterConfiguration() {
    return this._tokenExchangeRequesterConfiguration;
  }
  public putTokenExchangeRequesterConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfiguration) {
    this._tokenExchangeRequesterConfiguration.internalValue = value;
  }
  public resetTokenExchangeRequesterConfiguration() {
    this._tokenExchangeRequesterConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenExchangeRequesterConfigurationInput() {
    return this._tokenExchangeRequesterConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#instance_url CredentialbrokerCredentialProvider#instance_url}
  */
  readonly instanceUrl?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CredentialbrokerCredentialProvider#on_behalf_of_token_exchange_configuration}
  */
  readonly onBehalfOfTokenExchangeConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
    instance_url: cdktn.stringToTerraform(struct!.instanceUrl),
    on_behalf_of_token_exchange_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration",
    },
    instance_url: {
      value: cdktn.stringToHclTerraform(struct!.instanceUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    on_behalf_of_token_exchange_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    if (this._instanceUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.instanceUrl = this._instanceUrl;
    }
    if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
      this._instanceUrl = undefined;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
      this._instanceUrl = value.instanceUrl;
      this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }

  // instance_url - computed: true, optional: true, required: false
  private _instanceUrl?: string; 
  public get instanceUrl() {
    return this.getStringAttribute('instance_url');
  }
  public set instanceUrl(value: string) {
    this._instanceUrl = value;
  }
  public resetInstanceUrl() {
    this._instanceUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get instanceUrlInput() {
    return this._instanceUrl;
  }

  // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
  private _onBehalfOfTokenExchangeConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationOutputReference(this, "on_behalf_of_token_exchange_configuration");
  public get onBehalfOfTokenExchangeConfiguration() {
    return this._onBehalfOfTokenExchangeConfiguration;
  }
  public putOnBehalfOfTokenExchangeConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfiguration) {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
  }
  public resetOnBehalfOfTokenExchangeConfiguration() {
    this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get onBehalfOfTokenExchangeConfigurationInput() {
    return this._onBehalfOfTokenExchangeConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CredentialbrokerCredentialProvider#json_key}
  */
  readonly jsonKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CredentialbrokerCredentialProvider#secret_id}
  */
  readonly secretId?: string;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    json_key: cdktn.stringToTerraform(struct!.jsonKey),
    secret_id: cdktn.stringToTerraform(struct!.secretId),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    json_key: {
      value: cdktn.stringToHclTerraform(struct!.jsonKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_id: {
      value: cdktn.stringToHclTerraform(struct!.secretId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._jsonKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonKey = this._jsonKey;
    }
    if (this._secretId !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretId = this._secretId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._jsonKey = undefined;
      this._secretId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._jsonKey = value.jsonKey;
      this._secretId = value.secretId;
    }
  }

  // json_key - computed: true, optional: true, required: false
  private _jsonKey?: string; 
  public get jsonKey() {
    return this.getStringAttribute('json_key');
  }
  public set jsonKey(value: string) {
    this._jsonKey = value;
  }
  public resetJsonKey() {
    this._jsonKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonKeyInput() {
    return this._jsonKey;
  }

  // secret_id - computed: true, optional: true, required: false
  private _secretId?: string; 
  public get secretId() {
    return this.getStringAttribute('secret_id');
  }
  public set secretId(value: string) {
    this._secretId = value;
  }
  public resetSecretId() {
    this._secretId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretIdInput() {
    return this._secretId;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CredentialbrokerCredentialProvider#client_secret_reference}
  */
  readonly clientSecretReference?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    client_secret_reference: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToTerraform(struct!.clientSecretReference),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_reference: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceToHclTerraform(struct!.clientSecretReference),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._clientSecretReference?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientSecret = undefined;
      this._clientSecretReference.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientSecret = value.clientSecret;
      this._clientSecretReference.internalValue = value.clientSecretReference;
    }
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // client_secret_reference - computed: true, optional: true, required: false
  private _clientSecretReference = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceOutputReference(this, "client_secret_reference");
  public get clientSecretReference() {
    return this._clientSecretReference;
  }
  public putClientSecretReference(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReference) {
    this._clientSecretReference.internalValue = value;
  }
  public resetClientSecretReference() {
    this._clientSecretReference.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretReferenceInput() {
    return this._clientSecretReference.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CredentialbrokerCredentialProvider#client_authentication_method}
  */
  readonly clientAuthenticationMethod?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CredentialbrokerCredentialProvider#client_id}
  */
  readonly clientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CredentialbrokerCredentialProvider#client_secret}
  */
  readonly clientSecret?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretToTerraform(struct!.clientSecret),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_method: {
      value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretToHclTerraform(struct!.clientSecret),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = undefined;
      this._clientId = undefined;
      this._clientSecret.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationMethod = value.clientAuthenticationMethod;
      this._clientId = value.clientId;
      this._clientSecret.internalValue = value.clientSecret;
    }
  }

  // client_authentication_method - computed: true, optional: true, required: false
  private _clientAuthenticationMethod?: string; 
  public get clientAuthenticationMethod() {
    return this.getStringAttribute('client_authentication_method');
  }
  public set clientAuthenticationMethod(value: string) {
    this._clientAuthenticationMethod = value;
  }
  public resetClientAuthenticationMethod() {
    this._clientAuthenticationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationMethodInput() {
    return this._clientAuthenticationMethod;
  }

  // client_id - computed: true, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: true, optional: true, required: false
  private _clientSecret = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretOutputReference(this, "client_secret");
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecret) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CredentialbrokerCredentialProvider#client_authentication_configuration}
  */
  readonly clientAuthenticationConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_authentication_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationToTerraform(struct!.clientAuthenticationConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_authentication_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationToHclTerraform(struct!.clientAuthenticationConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
    }
  }

  // client_authentication_configuration - computed: true, optional: true, required: false
  private _clientAuthenticationConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationOutputReference(this, "client_authentication_configuration");
  public get clientAuthenticationConfiguration() {
    return this._clientAuthenticationConfiguration;
  }
  public putClientAuthenticationConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfiguration) {
    this._clientAuthenticationConfiguration.internalValue = value;
  }
  public resetClientAuthenticationConfiguration() {
    this._clientAuthenticationConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAuthenticationConfigurationInput() {
    return this._clientAuthenticationConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#atlassian_configuration CredentialbrokerCredentialProvider#atlassian_configuration}
  */
  readonly atlassianConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#cognito_configuration CredentialbrokerCredentialProvider#cognito_configuration}
  */
  readonly cognitoConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#custom_configuration CredentialbrokerCredentialProvider#custom_configuration}
  */
  readonly customConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#github_configuration CredentialbrokerCredentialProvider#github_configuration}
  */
  readonly githubConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#google_configuration CredentialbrokerCredentialProvider#google_configuration}
  */
  readonly googleConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#linkedin_configuration CredentialbrokerCredentialProvider#linkedin_configuration}
  */
  readonly linkedinConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#microsoft_configuration CredentialbrokerCredentialProvider#microsoft_configuration}
  */
  readonly microsoftConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#okta_configuration CredentialbrokerCredentialProvider#okta_configuration}
  */
  readonly oktaConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#salesforce_configuration CredentialbrokerCredentialProvider#salesforce_configuration}
  */
  readonly salesforceConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#slack_configuration CredentialbrokerCredentialProvider#slack_configuration}
  */
  readonly slackConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    atlassian_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationToTerraform(struct!.atlassianConfiguration),
    cognito_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationToTerraform(struct!.cognitoConfiguration),
    custom_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationToTerraform(struct!.customConfiguration),
    github_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationToTerraform(struct!.githubConfiguration),
    google_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationToTerraform(struct!.googleConfiguration),
    linkedin_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationToTerraform(struct!.linkedinConfiguration),
    microsoft_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationToTerraform(struct!.microsoftConfiguration),
    okta_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationToTerraform(struct!.oktaConfiguration),
    salesforce_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationToTerraform(struct!.salesforceConfiguration),
    slack_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationToTerraform(struct!.slackConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    atlassian_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationToHclTerraform(struct!.atlassianConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration",
    },
    cognito_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationToHclTerraform(struct!.cognitoConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration",
    },
    custom_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationToHclTerraform(struct!.customConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration",
    },
    github_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationToHclTerraform(struct!.githubConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration",
    },
    google_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationToHclTerraform(struct!.googleConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration",
    },
    linkedin_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationToHclTerraform(struct!.linkedinConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration",
    },
    microsoft_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationToHclTerraform(struct!.microsoftConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration",
    },
    okta_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationToHclTerraform(struct!.oktaConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration",
    },
    salesforce_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationToHclTerraform(struct!.salesforceConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration",
    },
    slack_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationToHclTerraform(struct!.slackConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._atlassianConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.atlassianConfiguration = this._atlassianConfiguration?.internalValue;
    }
    if (this._cognitoConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cognitoConfiguration = this._cognitoConfiguration?.internalValue;
    }
    if (this._customConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.customConfiguration = this._customConfiguration?.internalValue;
    }
    if (this._githubConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.githubConfiguration = this._githubConfiguration?.internalValue;
    }
    if (this._googleConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.googleConfiguration = this._googleConfiguration?.internalValue;
    }
    if (this._linkedinConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.linkedinConfiguration = this._linkedinConfiguration?.internalValue;
    }
    if (this._microsoftConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.microsoftConfiguration = this._microsoftConfiguration?.internalValue;
    }
    if (this._oktaConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.oktaConfiguration = this._oktaConfiguration?.internalValue;
    }
    if (this._salesforceConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.salesforceConfiguration = this._salesforceConfiguration?.internalValue;
    }
    if (this._slackConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.slackConfiguration = this._slackConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._atlassianConfiguration.internalValue = undefined;
      this._cognitoConfiguration.internalValue = undefined;
      this._customConfiguration.internalValue = undefined;
      this._githubConfiguration.internalValue = undefined;
      this._googleConfiguration.internalValue = undefined;
      this._linkedinConfiguration.internalValue = undefined;
      this._microsoftConfiguration.internalValue = undefined;
      this._oktaConfiguration.internalValue = undefined;
      this._salesforceConfiguration.internalValue = undefined;
      this._slackConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._atlassianConfiguration.internalValue = value.atlassianConfiguration;
      this._cognitoConfiguration.internalValue = value.cognitoConfiguration;
      this._customConfiguration.internalValue = value.customConfiguration;
      this._githubConfiguration.internalValue = value.githubConfiguration;
      this._googleConfiguration.internalValue = value.googleConfiguration;
      this._linkedinConfiguration.internalValue = value.linkedinConfiguration;
      this._microsoftConfiguration.internalValue = value.microsoftConfiguration;
      this._oktaConfiguration.internalValue = value.oktaConfiguration;
      this._salesforceConfiguration.internalValue = value.salesforceConfiguration;
      this._slackConfiguration.internalValue = value.slackConfiguration;
    }
  }

  // atlassian_configuration - computed: true, optional: true, required: false
  private _atlassianConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationOutputReference(this, "atlassian_configuration");
  public get atlassianConfiguration() {
    return this._atlassianConfiguration;
  }
  public putAtlassianConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfiguration) {
    this._atlassianConfiguration.internalValue = value;
  }
  public resetAtlassianConfiguration() {
    this._atlassianConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get atlassianConfigurationInput() {
    return this._atlassianConfiguration.internalValue;
  }

  // cognito_configuration - computed: true, optional: true, required: false
  private _cognitoConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOutputReference(this, "cognito_configuration");
  public get cognitoConfiguration() {
    return this._cognitoConfiguration;
  }
  public putCognitoConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfiguration) {
    this._cognitoConfiguration.internalValue = value;
  }
  public resetCognitoConfiguration() {
    this._cognitoConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cognitoConfigurationInput() {
    return this._cognitoConfiguration.internalValue;
  }

  // custom_configuration - computed: true, optional: true, required: false
  private _customConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOutputReference(this, "custom_configuration");
  public get customConfiguration() {
    return this._customConfiguration;
  }
  public putCustomConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfiguration) {
    this._customConfiguration.internalValue = value;
  }
  public resetCustomConfiguration() {
    this._customConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customConfigurationInput() {
    return this._customConfiguration.internalValue;
  }

  // github_configuration - computed: true, optional: true, required: false
  private _githubConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationOutputReference(this, "github_configuration");
  public get githubConfiguration() {
    return this._githubConfiguration;
  }
  public putGithubConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfiguration) {
    this._githubConfiguration.internalValue = value;
  }
  public resetGithubConfiguration() {
    this._githubConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get githubConfigurationInput() {
    return this._githubConfiguration.internalValue;
  }

  // google_configuration - computed: true, optional: true, required: false
  private _googleConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationOutputReference(this, "google_configuration");
  public get googleConfiguration() {
    return this._googleConfiguration;
  }
  public putGoogleConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfiguration) {
    this._googleConfiguration.internalValue = value;
  }
  public resetGoogleConfiguration() {
    this._googleConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get googleConfigurationInput() {
    return this._googleConfiguration.internalValue;
  }

  // linkedin_configuration - computed: true, optional: true, required: false
  private _linkedinConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationOutputReference(this, "linkedin_configuration");
  public get linkedinConfiguration() {
    return this._linkedinConfiguration;
  }
  public putLinkedinConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfiguration) {
    this._linkedinConfiguration.internalValue = value;
  }
  public resetLinkedinConfiguration() {
    this._linkedinConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get linkedinConfigurationInput() {
    return this._linkedinConfiguration.internalValue;
  }

  // microsoft_configuration - computed: true, optional: true, required: false
  private _microsoftConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOutputReference(this, "microsoft_configuration");
  public get microsoftConfiguration() {
    return this._microsoftConfiguration;
  }
  public putMicrosoftConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfiguration) {
    this._microsoftConfiguration.internalValue = value;
  }
  public resetMicrosoftConfiguration() {
    this._microsoftConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get microsoftConfigurationInput() {
    return this._microsoftConfiguration.internalValue;
  }

  // okta_configuration - computed: true, optional: true, required: false
  private _oktaConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOutputReference(this, "okta_configuration");
  public get oktaConfiguration() {
    return this._oktaConfiguration;
  }
  public putOktaConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfiguration) {
    this._oktaConfiguration.internalValue = value;
  }
  public resetOktaConfiguration() {
    this._oktaConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oktaConfigurationInput() {
    return this._oktaConfiguration.internalValue;
  }

  // salesforce_configuration - computed: true, optional: true, required: false
  private _salesforceConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOutputReference(this, "salesforce_configuration");
  public get salesforceConfiguration() {
    return this._salesforceConfiguration;
  }
  public putSalesforceConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfiguration) {
    this._salesforceConfiguration.internalValue = value;
  }
  public resetSalesforceConfiguration() {
    this._salesforceConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get salesforceConfigurationInput() {
    return this._salesforceConfiguration.internalValue;
  }

  // slack_configuration - computed: true, optional: true, required: false
  private _slackConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationOutputReference(this, "slack_configuration");
  public get slackConfiguration() {
    return this._slackConfiguration;
  }
  public putSlackConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfiguration) {
    this._slackConfiguration.internalValue = value;
  }
  public resetSlackConfiguration() {
    this._slackConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get slackConfigurationInput() {
    return this._slackConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#allowed_grant_types CredentialbrokerCredentialProvider#allowed_grant_types}
  */
  readonly allowedGrantTypes?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#allowed_session_binding_urls CredentialbrokerCredentialProvider#allowed_session_binding_urls}
  */
  readonly allowedSessionBindingUrls?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#provider_encryption_configuration CredentialbrokerCredentialProvider#provider_encryption_configuration}
  */
  readonly providerEncryptionConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#vendor_configuration_input CredentialbrokerCredentialProvider#vendor_configuration_input}
  */
  readonly vendorConfigurationInput?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allowed_grant_types: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedGrantTypes),
    allowed_session_binding_urls: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedSessionBindingUrls),
    provider_encryption_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationToTerraform(struct!.providerEncryptionConfiguration),
    vendor_configuration_input: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputToTerraform(struct!.vendorConfigurationInput),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allowed_grant_types: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedGrantTypes),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    allowed_session_binding_urls: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedSessionBindingUrls),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    provider_encryption_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationToHclTerraform(struct!.providerEncryptionConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration",
    },
    vendor_configuration_input: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputToHclTerraform(struct!.vendorConfigurationInput),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowedGrantTypes !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedGrantTypes = this._allowedGrantTypes;
    }
    if (this._allowedSessionBindingUrls !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedSessionBindingUrls = this._allowedSessionBindingUrls;
    }
    if (this._providerEncryptionConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.providerEncryptionConfiguration = this._providerEncryptionConfiguration?.internalValue;
    }
    if (this._vendorConfigurationInput?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.vendorConfigurationInput = this._vendorConfigurationInput?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowedGrantTypes = undefined;
      this._allowedSessionBindingUrls = undefined;
      this._providerEncryptionConfiguration.internalValue = undefined;
      this._vendorConfigurationInput.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowedGrantTypes = value.allowedGrantTypes;
      this._allowedSessionBindingUrls = value.allowedSessionBindingUrls;
      this._providerEncryptionConfiguration.internalValue = value.providerEncryptionConfiguration;
      this._vendorConfigurationInput.internalValue = value.vendorConfigurationInput;
    }
  }

  // allowed_grant_types - computed: true, optional: true, required: false
  private _allowedGrantTypes?: string[]; 
  public get allowedGrantTypes() {
    return cdktn.Fn.tolist(this.getListAttribute('allowed_grant_types'));
  }
  public set allowedGrantTypes(value: string[]) {
    this._allowedGrantTypes = value;
  }
  public resetAllowedGrantTypes() {
    this._allowedGrantTypes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedGrantTypesInput() {
    return this._allowedGrantTypes;
  }

  // allowed_session_binding_urls - computed: true, optional: true, required: false
  private _allowedSessionBindingUrls?: string[]; 
  public get allowedSessionBindingUrls() {
    return cdktn.Fn.tolist(this.getListAttribute('allowed_session_binding_urls'));
  }
  public set allowedSessionBindingUrls(value: string[]) {
    this._allowedSessionBindingUrls = value;
  }
  public resetAllowedSessionBindingUrls() {
    this._allowedSessionBindingUrls = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedSessionBindingUrlsInput() {
    return this._allowedSessionBindingUrls;
  }

  // provider_encryption_configuration - computed: true, optional: true, required: false
  private _providerEncryptionConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationOutputReference(this, "provider_encryption_configuration");
  public get providerEncryptionConfiguration() {
    return this._providerEncryptionConfiguration;
  }
  public putProviderEncryptionConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfiguration) {
    this._providerEncryptionConfiguration.internalValue = value;
  }
  public resetProviderEncryptionConfiguration() {
    this._providerEncryptionConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerEncryptionConfigurationInput() {
    return this._providerEncryptionConfiguration.internalValue;
  }

  // vendor_configuration_input - computed: true, optional: true, required: false
  private _vendorConfigurationInput = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOutputReference(this, "vendor_configuration_input");
  public get vendorConfigurationInput() {
    return this._vendorConfigurationInput;
  }
  public putVendorConfigurationInput(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInput) {
    this._vendorConfigurationInput.internalValue = value;
  }
  public resetVendorConfigurationInput() {
    this._vendorConfigurationInput.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get vendorConfigurationInputInput() {
    return this._vendorConfigurationInput.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderProviderConfigurationInput {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#api_key_configuration CredentialbrokerCredentialProvider#api_key_configuration}
  */
  readonly apiKeyConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#oauth_configuration CredentialbrokerCredentialProvider#oauth_configuration}
  */
  readonly oauthConfiguration?: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration;
}

export function credentialbrokerCredentialProviderProviderConfigurationInputToTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInput | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_key_configuration: credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationToTerraform(struct!.apiKeyConfiguration),
    oauth_configuration: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationToTerraform(struct!.oauthConfiguration),
  }
}


export function credentialbrokerCredentialProviderProviderConfigurationInputToHclTerraform(struct?: CredentialbrokerCredentialProviderProviderConfigurationInput | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_key_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationToHclTerraform(struct!.apiKeyConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration",
    },
    oauth_configuration: {
      value: credentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationToHclTerraform(struct!.oauthConfiguration),
      isBlock: true,
      type: "struct",
      storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class CredentialbrokerCredentialProviderProviderConfigurationInputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): CredentialbrokerCredentialProviderProviderConfigurationInput | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiKeyConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiKeyConfiguration = this._apiKeyConfiguration?.internalValue;
    }
    if (this._oauthConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthConfiguration = this._oauthConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: CredentialbrokerCredentialProviderProviderConfigurationInput | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._apiKeyConfiguration.internalValue = undefined;
      this._oauthConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._apiKeyConfiguration.internalValue = value.apiKeyConfiguration;
      this._oauthConfiguration.internalValue = value.oauthConfiguration;
    }
  }

  // api_key_configuration - computed: true, optional: true, required: false
  private _apiKeyConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfigurationOutputReference(this, "api_key_configuration");
  public get apiKeyConfiguration() {
    return this._apiKeyConfiguration;
  }
  public putApiKeyConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputApiKeyConfiguration) {
    this._apiKeyConfiguration.internalValue = value;
  }
  public resetApiKeyConfiguration() {
    this._apiKeyConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiKeyConfigurationInput() {
    return this._apiKeyConfiguration.internalValue;
  }

  // oauth_configuration - computed: true, optional: true, required: false
  private _oauthConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfigurationOutputReference(this, "oauth_configuration");
  public get oauthConfiguration() {
    return this._oauthConfiguration;
  }
  public putOauthConfiguration(value: CredentialbrokerCredentialProviderProviderConfigurationInputOauthConfiguration) {
    this._oauthConfiguration.internalValue = value;
  }
  public resetOauthConfiguration() {
    this._oauthConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthConfigurationInput() {
    return this._oauthConfiguration.internalValue;
  }
}
export interface CredentialbrokerCredentialProviderTags {
  /**
  * The key name of the tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#key CredentialbrokerCredentialProvider#key}
  */
  readonly key?: string;
  /**
  * The value for the tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#value CredentialbrokerCredentialProvider#value}
  */
  readonly value?: string;
}

export function credentialbrokerCredentialProviderTagsToTerraform(struct?: CredentialbrokerCredentialProviderTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function credentialbrokerCredentialProviderTagsToHclTerraform(struct?: CredentialbrokerCredentialProviderTags | cdktn.IResolvable): any {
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

export class CredentialbrokerCredentialProviderTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): CredentialbrokerCredentialProviderTags | cdktn.IResolvable | undefined {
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

  public set internalValue(value: CredentialbrokerCredentialProviderTags | cdktn.IResolvable | undefined) {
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

export class CredentialbrokerCredentialProviderTagsList extends cdktn.ComplexList {
  public internalValue? : CredentialbrokerCredentialProviderTags[] | cdktn.IResolvable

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
  public get(index: number): CredentialbrokerCredentialProviderTagsOutputReference {
    return new CredentialbrokerCredentialProviderTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider awscc_credentialbroker_credential_provider}
*/
export class CredentialbrokerCredentialProvider extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "awscc_credentialbroker_credential_provider";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a CredentialbrokerCredentialProvider resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the CredentialbrokerCredentialProvider to import
  * @param importFromId The id of the existing CredentialbrokerCredentialProvider that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the CredentialbrokerCredentialProvider to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_credentialbroker_credential_provider", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider awscc_credentialbroker_credential_provider} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options CredentialbrokerCredentialProviderConfig
  */
  public constructor(scope: Construct, id: string, config: CredentialbrokerCredentialProviderConfig) {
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
    this._credentialProviderPoolIdentifier = config.credentialProviderPoolIdentifier;
    this._name = config.name;
    this._providerConfigurationInput.internalValue = config.providerConfigurationInput;
    this._tags.internalValue = config.tags;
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

  // credential_provider_pool_identifier - computed: false, optional: false, required: true
  private _credentialProviderPoolIdentifier?: string; 
  public get credentialProviderPoolIdentifier() {
    return this.getStringAttribute('credential_provider_pool_identifier');
  }
  public set credentialProviderPoolIdentifier(value: string) {
    this._credentialProviderPoolIdentifier = value;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialProviderPoolIdentifierInput() {
    return this._credentialProviderPoolIdentifier;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // provider_configuration - computed: true, optional: false, required: false
  private _providerConfiguration = new CredentialbrokerCredentialProviderProviderConfigurationOutputReference(this, "provider_configuration");
  public get providerConfiguration() {
    return this._providerConfiguration;
  }

  // provider_configuration_input - computed: false, optional: false, required: true
  private _providerConfigurationInput = new CredentialbrokerCredentialProviderProviderConfigurationInputOutputReference(this, "provider_configuration_input");
  public get providerConfigurationInput() {
    return this._providerConfigurationInput;
  }
  public putProviderConfigurationInput(value: CredentialbrokerCredentialProviderProviderConfigurationInput) {
    this._providerConfigurationInput.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get providerConfigurationInputInput() {
    return this._providerConfigurationInput.internalValue;
  }

  // provider_type - computed: true, optional: false, required: false
  public get providerType() {
    return this.getStringAttribute('provider_type');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // tags - computed: true, optional: true, required: false
  private _tags = new CredentialbrokerCredentialProviderTagsList(this, "tags", true);
  public get tags() {
    return this._tags;
  }
  public putTags(value: CredentialbrokerCredentialProviderTags[] | cdktn.IResolvable) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags.internalValue;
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
      credential_provider_pool_identifier: cdktn.stringToTerraform(this._credentialProviderPoolIdentifier),
      name: cdktn.stringToTerraform(this._name),
      provider_configuration_input: credentialbrokerCredentialProviderProviderConfigurationInputToTerraform(this._providerConfigurationInput.internalValue),
      tags: cdktn.listMapper(credentialbrokerCredentialProviderTagsToTerraform, false)(this._tags.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      credential_provider_pool_identifier: {
        value: cdktn.stringToHclTerraform(this._credentialProviderPoolIdentifier),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      provider_configuration_input: {
        value: credentialbrokerCredentialProviderProviderConfigurationInputToHclTerraform(this._providerConfigurationInput.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "CredentialbrokerCredentialProviderProviderConfigurationInput",
      },
      tags: {
        value: cdktn.listMapperHcl(credentialbrokerCredentialProviderTagsToHclTerraform, false)(this._tags.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "CredentialbrokerCredentialProviderTagsList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
