# `credentialbrokerCredentialProviderPool` Submodule <a name="`credentialbrokerCredentialProviderPool` Submodule" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CredentialbrokerCredentialProviderPool <a name="CredentialbrokerCredentialProviderPool" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool | awscc_credentialbroker_credential_provider_pool}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPool;

CredentialbrokerCredentialProviderPool.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .encryptionConfiguration(CredentialbrokerCredentialProviderPoolEncryptionConfiguration)
//  .identityCenterConfiguration(CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration)
//  .tags(IResolvable|java.util.List<CredentialbrokerCredentialProviderPoolTags>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The name of a credential provider pool. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.encryptionConfiguration">encryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration \| CredentialbrokerCredentialProviderPool#encryption_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.identityCenterConfiguration">identityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration \| CredentialbrokerCredentialProviderPool#identity_center_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>></code> | An array of key-value pairs to apply to this resource. You can specify up to 50 tags. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The name of a credential provider pool.

Must be unique among the pools that currently exist in
your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
pool's name becomes available for reuse.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#name | CredentialbrokerCredentialProviderPool#name}

---

##### `encryptionConfiguration`<sup>Optional</sup> <a name="encryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.encryptionConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration | CredentialbrokerCredentialProviderPool#encryption_configuration}.

---

##### `identityCenterConfiguration`<sup>Optional</sup> <a name="identityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.identityCenterConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration | CredentialbrokerCredentialProviderPool#identity_center_configuration}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>>

An array of key-value pairs to apply to this resource. You can specify up to 50 tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#tags | CredentialbrokerCredentialProviderPool#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration">putEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration">putIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration">resetEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration">resetIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putEncryptionConfiguration` <a name="putEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration"></a>

```java
public void putEncryptionConfiguration(CredentialbrokerCredentialProviderPoolEncryptionConfiguration value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---

##### `putIdentityCenterConfiguration` <a name="putIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration"></a>

```java
public void putIdentityCenterConfiguration(CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<CredentialbrokerCredentialProviderPoolTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>>

---

##### `resetEncryptionConfiguration` <a name="resetEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration"></a>

```java
public void resetEncryptionConfiguration()
```

##### `resetIdentityCenterConfiguration` <a name="resetIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration"></a>

```java
public void resetIdentityCenterConfiguration()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags"></a>

```java
public void resetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPool;

CredentialbrokerCredentialProviderPool.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPool;

CredentialbrokerCredentialProviderPool.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPool;

CredentialbrokerCredentialProviderPool.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPool;

CredentialbrokerCredentialProviderPool.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),CredentialbrokerCredentialProviderPool.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the CredentialbrokerCredentialProviderPool to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing CredentialbrokerCredentialProviderPool that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the CredentialbrokerCredentialProviderPool to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn">credentialProviderPoolArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier">credentialProviderPoolIdentifier</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration">encryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn">identityCenterApplicationArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration">identityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput">encryptionConfigurationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput">identityCenterConfigurationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `credentialProviderPoolArn`<sup>Required</sup> <a name="credentialProviderPoolArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn"></a>

```java
public java.lang.String getCredentialProviderPoolArn();
```

- *Type:* java.lang.String

---

##### `credentialProviderPoolIdentifier`<sup>Required</sup> <a name="credentialProviderPoolIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier"></a>

```java
public java.lang.String getCredentialProviderPoolIdentifier();
```

- *Type:* java.lang.String

---

##### `encryptionConfiguration`<sup>Required</sup> <a name="encryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration"></a>

```java
public CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference getEncryptionConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `identityCenterApplicationArn`<sup>Required</sup> <a name="identityCenterApplicationArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn"></a>

```java
public java.lang.String getIdentityCenterApplicationArn();
```

- *Type:* java.lang.String

---

##### `identityCenterConfiguration`<sup>Required</sup> <a name="identityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration"></a>

```java
public CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference getIdentityCenterConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a>

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags"></a>

```java
public CredentialbrokerCredentialProviderPoolTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `encryptionConfigurationInput`<sup>Optional</sup> <a name="encryptionConfigurationInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput"></a>

```java
public IResolvable|CredentialbrokerCredentialProviderPoolEncryptionConfiguration getEncryptionConfigurationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---

##### `identityCenterConfigurationInput`<sup>Optional</sup> <a name="identityCenterConfigurationInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput"></a>

```java
public IResolvable|CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration getIdentityCenterConfigurationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput"></a>

```java
public IResolvable|java.util.List<CredentialbrokerCredentialProviderPoolTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### CredentialbrokerCredentialProviderPoolConfig <a name="CredentialbrokerCredentialProviderPoolConfig" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolConfig;

CredentialbrokerCredentialProviderPoolConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .encryptionConfiguration(CredentialbrokerCredentialProviderPoolEncryptionConfiguration)
//  .identityCenterConfiguration(CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration)
//  .tags(IResolvable|java.util.List<CredentialbrokerCredentialProviderPoolTags>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name">name</a></code> | <code>java.lang.String</code> | The name of a credential provider pool. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration">encryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration \| CredentialbrokerCredentialProviderPool#encryption_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration">identityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration \| CredentialbrokerCredentialProviderPool#identity_center_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>></code> | An array of key-value pairs to apply to this resource. You can specify up to 50 tags. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The name of a credential provider pool.

Must be unique among the pools that currently exist in
your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
pool's name becomes available for reuse.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#name | CredentialbrokerCredentialProviderPool#name}

---

##### `encryptionConfiguration`<sup>Optional</sup> <a name="encryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration"></a>

```java
public CredentialbrokerCredentialProviderPoolEncryptionConfiguration getEncryptionConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration | CredentialbrokerCredentialProviderPool#encryption_configuration}.

---

##### `identityCenterConfiguration`<sup>Optional</sup> <a name="identityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration"></a>

```java
public CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration getIdentityCenterConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration | CredentialbrokerCredentialProviderPool#identity_center_configuration}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags"></a>

```java
public IResolvable|java.util.List<CredentialbrokerCredentialProviderPoolTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>>

An array of key-value pairs to apply to this resource. You can specify up to 50 tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#tags | CredentialbrokerCredentialProviderPool#tags}

---

### CredentialbrokerCredentialProviderPoolEncryptionConfiguration <a name="CredentialbrokerCredentialProviderPoolEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration;

CredentialbrokerCredentialProviderPoolEncryptionConfiguration.builder()
//  .customerManaged(CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged)
//  .serviceManaged(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged">customerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed \| CredentialbrokerCredentialProviderPool#customer_managed}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged">serviceManaged</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed \| CredentialbrokerCredentialProviderPool#service_managed}. |

---

##### `customerManaged`<sup>Optional</sup> <a name="customerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged"></a>

```java
public CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged getCustomerManaged();
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed | CredentialbrokerCredentialProviderPool#customer_managed}.

---

##### `serviceManaged`<sup>Optional</sup> <a name="serviceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged"></a>

```java
public java.lang.String getServiceManaged();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed | CredentialbrokerCredentialProviderPool#service_managed}.

---

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged;

CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.builder()
//  .kmsKeyIdentifier(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier">kmsKeyIdentifier</a></code> | <code>java.lang.String</code> | The ARN of the customer managed AWS KMS key. |

---

##### `kmsKeyIdentifier`<sup>Optional</sup> <a name="kmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier"></a>

```java
public java.lang.String getKmsKeyIdentifier();
```

- *Type:* java.lang.String

The ARN of the customer managed AWS KMS key.

A key ID, alias name or alias ARN is not accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#kms_key_identifier | CredentialbrokerCredentialProviderPool#kms_key_identifier}

---

### CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration;

CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.builder()
//  .idcInstanceArn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn">idcInstanceArn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn \| CredentialbrokerCredentialProviderPool#idc_instance_arn}. |

---

##### `idcInstanceArn`<sup>Optional</sup> <a name="idcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn"></a>

```java
public java.lang.String getIdcInstanceArn();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn | CredentialbrokerCredentialProviderPool#idc_instance_arn}.

---

### CredentialbrokerCredentialProviderPoolTags <a name="CredentialbrokerCredentialProviderPoolTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolTags;

CredentialbrokerCredentialProviderPoolTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key">key</a></code> | <code>java.lang.String</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value">value</a></code> | <code>java.lang.String</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#key | CredentialbrokerCredentialProviderPool#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#value | CredentialbrokerCredentialProviderPool#value}

---

## Classes <a name="Classes" id="Classes"></a>

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference;

new CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier">resetKmsKeyIdentifier</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKmsKeyIdentifier` <a name="resetKmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier"></a>

```java
public void resetKmsKeyIdentifier()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput">kmsKeyIdentifierInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier">kmsKeyIdentifier</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `kmsKeyIdentifierInput`<sup>Optional</sup> <a name="kmsKeyIdentifierInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput"></a>

```java
public java.lang.String getKmsKeyIdentifierInput();
```

- *Type:* java.lang.String

---

##### `kmsKeyIdentifier`<sup>Required</sup> <a name="kmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier"></a>

```java
public java.lang.String getKmsKeyIdentifier();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue"></a>

```java
public IResolvable|CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---


### CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference;

new CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged">putCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged">resetCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged">resetServiceManaged</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCustomerManaged` <a name="putCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged"></a>

```java
public void putCustomerManaged(CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---

##### `resetCustomerManaged` <a name="resetCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged"></a>

```java
public void resetCustomerManaged()
```

##### `resetServiceManaged` <a name="resetServiceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged"></a>

```java
public void resetServiceManaged()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged">customerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput">customerManagedInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput">serviceManagedInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged">serviceManaged</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `customerManaged`<sup>Required</sup> <a name="customerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged"></a>

```java
public CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference getCustomerManaged();
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a>

---

##### `customerManagedInput`<sup>Optional</sup> <a name="customerManagedInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput"></a>

```java
public IResolvable|CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged getCustomerManagedInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---

##### `serviceManagedInput`<sup>Optional</sup> <a name="serviceManagedInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput"></a>

```java
public java.lang.String getServiceManagedInput();
```

- *Type:* java.lang.String

---

##### `serviceManaged`<sup>Required</sup> <a name="serviceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged"></a>

```java
public java.lang.String getServiceManaged();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue"></a>

```java
public IResolvable|CredentialbrokerCredentialProviderPoolEncryptionConfiguration getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---


### CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference;

new CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn">resetIdcInstanceArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIdcInstanceArn` <a name="resetIdcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn"></a>

```java
public void resetIdcInstanceArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput">idcInstanceArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn">idcInstanceArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `idcInstanceArnInput`<sup>Optional</sup> <a name="idcInstanceArnInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput"></a>

```java
public java.lang.String getIdcInstanceArnInput();
```

- *Type:* java.lang.String

---

##### `idcInstanceArn`<sup>Required</sup> <a name="idcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn"></a>

```java
public java.lang.String getIdcInstanceArn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue"></a>

```java
public IResolvable|CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---


### CredentialbrokerCredentialProviderPoolTagsList <a name="CredentialbrokerCredentialProviderPoolTagsList" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolTagsList;

new CredentialbrokerCredentialProviderPoolTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get"></a>

```java
public CredentialbrokerCredentialProviderPoolTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<CredentialbrokerCredentialProviderPoolTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>>

---


### CredentialbrokerCredentialProviderPoolTagsOutputReference <a name="CredentialbrokerCredentialProviderPoolTagsOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.credentialbroker_credential_provider_pool.CredentialbrokerCredentialProviderPoolTagsOutputReference;

new CredentialbrokerCredentialProviderPoolTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|CredentialbrokerCredentialProviderPoolTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags">CredentialbrokerCredentialProviderPoolTags</a>

---



