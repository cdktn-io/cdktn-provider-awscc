# `cloudextensionsProfileEntry` Submodule <a name="`cloudextensionsProfileEntry` Submodule" id="@cdktn/provider-awscc.cloudextensionsProfileEntry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CloudextensionsProfileEntry <a name="CloudextensionsProfileEntry" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry | awscc_cloudextensions_profile_entry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntry;

CloudextensionsProfileEntry.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .extensionId(java.lang.String)
    .profileId(java.lang.String)
//  .approve(java.util.List<java.lang.String>)
//  .description(java.lang.String)
//  .executionRole(java.lang.String)
//  .interfaces(IResolvable|java.util.List<CloudextensionsProfileEntryInterfaces>)
//  .name(java.lang.String)
//  .settings(java.lang.String)
//  .tags(IResolvable|java.util.List<CloudextensionsProfileEntryTags>)
//  .versionPolicy(CloudextensionsProfileEntryVersionPolicy)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.extensionId">extensionId</a></code> | <code>java.lang.String</code> | The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.profileId">profileId</a></code> | <code>java.lang.String</code> | The identifier of the profile this entry belongs to. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.approve">approve</a></code> | <code>java.util.List<java.lang.String></code> | The capability paths to approve. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.description">description</a></code> | <code>java.lang.String</code> | A description of the entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.executionRole">executionRole</a></code> | <code>java.lang.String</code> | The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.interfaces">interfaces</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>></code> | Options for the interfaces the extension declares, one item per interface id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The name of the entry, unique within its profile. Defaults to the name of the extension. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.settings">settings</a></code> | <code>java.lang.String</code> | The setting values to use for this extension, as free-form JSON. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>></code> | Tags to assign to the profile entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.versionPolicy">versionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | Controls which extension version this entry tracks and how it adopts new releases. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `extensionId`<sup>Required</sup> <a name="extensionId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.extensionId"></a>

- *Type:* java.lang.String

The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_id | CloudextensionsProfileEntry#extension_id}

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.profileId"></a>

- *Type:* java.lang.String

The identifier of the profile this entry belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#profile_id | CloudextensionsProfileEntry#profile_id}

---

##### `approve`<sup>Optional</sup> <a name="approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.approve"></a>

- *Type:* java.util.List<java.lang.String>

The capability paths to approve.

Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#approve | CloudextensionsProfileEntry#approve}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.description"></a>

- *Type:* java.lang.String

A description of the entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#description | CloudextensionsProfileEntry#description}

---

##### `executionRole`<sup>Optional</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.executionRole"></a>

- *Type:* java.lang.String

The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#execution_role | CloudextensionsProfileEntry#execution_role}

---

##### `interfaces`<sup>Optional</sup> <a name="interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.interfaces"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>>

Options for the interfaces the extension declares, one item per interface id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interfaces | CloudextensionsProfileEntry#interfaces}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The name of the entry, unique within its profile. Defaults to the name of the extension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#name | CloudextensionsProfileEntry#name}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.settings"></a>

- *Type:* java.lang.String

The setting values to use for this extension, as free-form JSON.

Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#settings | CloudextensionsProfileEntry#settings}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>>

Tags to assign to the profile entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#tags | CloudextensionsProfileEntry#tags}

---

##### `versionPolicy`<sup>Optional</sup> <a name="versionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.versionPolicy"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

Controls which extension version this entry tracks and how it adopts new releases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_policy | CloudextensionsProfileEntry#version_policy}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces">putInterfaces</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy">putVersionPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetApprove">resetApprove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetExecutionRole">resetExecutionRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetInterfaces">resetInterfaces</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetSettings">resetSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetVersionPolicy">resetVersionPolicy</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putInterfaces` <a name="putInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces"></a>

```java
public void putInterfaces(IResolvable|java.util.List<CloudextensionsProfileEntryInterfaces> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<CloudextensionsProfileEntryTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>>

---

##### `putVersionPolicy` <a name="putVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy"></a>

```java
public void putVersionPolicy(CloudextensionsProfileEntryVersionPolicy value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---

##### `resetApprove` <a name="resetApprove" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetApprove"></a>

```java
public void resetApprove()
```

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetDescription"></a>

```java
public void resetDescription()
```

##### `resetExecutionRole` <a name="resetExecutionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetExecutionRole"></a>

```java
public void resetExecutionRole()
```

##### `resetInterfaces` <a name="resetInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetInterfaces"></a>

```java
public void resetInterfaces()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetName"></a>

```java
public void resetName()
```

##### `resetSettings` <a name="resetSettings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetSettings"></a>

```java
public void resetSettings()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetTags"></a>

```java
public void resetTags()
```

##### `resetVersionPolicy` <a name="resetVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetVersionPolicy"></a>

```java
public void resetVersionPolicy()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntry;

CloudextensionsProfileEntry.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntry;

CloudextensionsProfileEntry.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntry;

CloudextensionsProfileEntry.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntry;

CloudextensionsProfileEntry.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),CloudextensionsProfileEntry.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the CloudextensionsProfileEntry to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing CloudextensionsProfileEntry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the CloudextensionsProfileEntry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approved">approved</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap">CloudextensionsProfileEntryApprovedMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.effectiveSettings">effectiveSettings</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionDisplayName">extensionDisplayName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.inherited">inherited</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference">CloudextensionsProfileEntryInheritedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfaces">interfaces</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList">CloudextensionsProfileEntryInterfacesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.latestVersion">latestVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileEntryId">profileEntryId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileName">profileName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.resolvedVersion">resolvedVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList">CloudextensionsProfileEntryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicy">versionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference">CloudextensionsProfileEntryVersionPolicyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approveInput">approveInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.descriptionInput">descriptionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRoleInput">executionRoleInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionIdInput">extensionIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfacesInput">interfacesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileIdInput">profileIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settingsInput">settingsInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicyInput">versionPolicyInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approve">approve</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRole">executionRole</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionId">extensionId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileId">profileId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settings">settings</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `approved`<sup>Required</sup> <a name="approved" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approved"></a>

```java
public CloudextensionsProfileEntryApprovedMap getApproved();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap">CloudextensionsProfileEntryApprovedMap</a>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `effectiveSettings`<sup>Required</sup> <a name="effectiveSettings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.effectiveSettings"></a>

```java
public java.lang.String getEffectiveSettings();
```

- *Type:* java.lang.String

---

##### `extensionDisplayName`<sup>Required</sup> <a name="extensionDisplayName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionDisplayName"></a>

```java
public java.lang.String getExtensionDisplayName();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `inherited`<sup>Required</sup> <a name="inherited" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.inherited"></a>

```java
public CloudextensionsProfileEntryInheritedOutputReference getInherited();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference">CloudextensionsProfileEntryInheritedOutputReference</a>

---

##### `interfaces`<sup>Required</sup> <a name="interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfaces"></a>

```java
public CloudextensionsProfileEntryInterfacesList getInterfaces();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList">CloudextensionsProfileEntryInterfacesList</a>

---

##### `latestVersion`<sup>Required</sup> <a name="latestVersion" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.latestVersion"></a>

```java
public java.lang.String getLatestVersion();
```

- *Type:* java.lang.String

---

##### `profileEntryId`<sup>Required</sup> <a name="profileEntryId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileEntryId"></a>

```java
public java.lang.String getProfileEntryId();
```

- *Type:* java.lang.String

---

##### `profileName`<sup>Required</sup> <a name="profileName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileName"></a>

```java
public java.lang.String getProfileName();
```

- *Type:* java.lang.String

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.resolvedVersion"></a>

```java
public java.lang.String getResolvedVersion();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tags"></a>

```java
public CloudextensionsProfileEntryTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList">CloudextensionsProfileEntryTagsList</a>

---

##### `versionPolicy`<sup>Required</sup> <a name="versionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicy"></a>

```java
public CloudextensionsProfileEntryVersionPolicyOutputReference getVersionPolicy();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference">CloudextensionsProfileEntryVersionPolicyOutputReference</a>

---

##### `approveInput`<sup>Optional</sup> <a name="approveInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approveInput"></a>

```java
public java.util.List<java.lang.String> getApproveInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.descriptionInput"></a>

```java
public java.lang.String getDescriptionInput();
```

- *Type:* java.lang.String

---

##### `executionRoleInput`<sup>Optional</sup> <a name="executionRoleInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRoleInput"></a>

```java
public java.lang.String getExecutionRoleInput();
```

- *Type:* java.lang.String

---

##### `extensionIdInput`<sup>Optional</sup> <a name="extensionIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionIdInput"></a>

```java
public java.lang.String getExtensionIdInput();
```

- *Type:* java.lang.String

---

##### `interfacesInput`<sup>Optional</sup> <a name="interfacesInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfacesInput"></a>

```java
public IResolvable|java.util.List<CloudextensionsProfileEntryInterfaces> getInterfacesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `profileIdInput`<sup>Optional</sup> <a name="profileIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileIdInput"></a>

```java
public java.lang.String getProfileIdInput();
```

- *Type:* java.lang.String

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settingsInput"></a>

```java
public java.lang.String getSettingsInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tagsInput"></a>

```java
public IResolvable|java.util.List<CloudextensionsProfileEntryTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>>

---

##### `versionPolicyInput`<sup>Optional</sup> <a name="versionPolicyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicyInput"></a>

```java
public IResolvable|CloudextensionsProfileEntryVersionPolicy getVersionPolicyInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---

##### `approve`<sup>Required</sup> <a name="approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approve"></a>

```java
public java.util.List<java.lang.String> getApprove();
```

- *Type:* java.util.List<java.lang.String>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `executionRole`<sup>Required</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRole"></a>

```java
public java.lang.String getExecutionRole();
```

- *Type:* java.lang.String

---

##### `extensionId`<sup>Required</sup> <a name="extensionId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionId"></a>

```java
public java.lang.String getExtensionId();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileId"></a>

```java
public java.lang.String getProfileId();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settings"></a>

```java
public java.lang.String getSettings();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### CloudextensionsProfileEntryApproved <a name="CloudextensionsProfileEntryApproved" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApproved;

CloudextensionsProfileEntryApproved.builder()
    .build();
```


### CloudextensionsProfileEntryApprovedAws <a name="CloudextensionsProfileEntryApprovedAws" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApprovedAws;

CloudextensionsProfileEntryApprovedAws.builder()
    .build();
```


### CloudextensionsProfileEntryApprovedExec <a name="CloudextensionsProfileEntryApprovedExec" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApprovedExec;

CloudextensionsProfileEntryApprovedExec.builder()
    .build();
```


### CloudextensionsProfileEntryApprovedFilesystem <a name="CloudextensionsProfileEntryApprovedFilesystem" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApprovedFilesystem;

CloudextensionsProfileEntryApprovedFilesystem.builder()
    .build();
```


### CloudextensionsProfileEntryConfig <a name="CloudextensionsProfileEntryConfig" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryConfig;

CloudextensionsProfileEntryConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .extensionId(java.lang.String)
    .profileId(java.lang.String)
//  .approve(java.util.List<java.lang.String>)
//  .description(java.lang.String)
//  .executionRole(java.lang.String)
//  .interfaces(IResolvable|java.util.List<CloudextensionsProfileEntryInterfaces>)
//  .name(java.lang.String)
//  .settings(java.lang.String)
//  .tags(IResolvable|java.util.List<CloudextensionsProfileEntryTags>)
//  .versionPolicy(CloudextensionsProfileEntryVersionPolicy)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.extensionId">extensionId</a></code> | <code>java.lang.String</code> | The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.profileId">profileId</a></code> | <code>java.lang.String</code> | The identifier of the profile this entry belongs to. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.approve">approve</a></code> | <code>java.util.List<java.lang.String></code> | The capability paths to approve. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.description">description</a></code> | <code>java.lang.String</code> | A description of the entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.executionRole">executionRole</a></code> | <code>java.lang.String</code> | The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.interfaces">interfaces</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>></code> | Options for the interfaces the extension declares, one item per interface id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.name">name</a></code> | <code>java.lang.String</code> | The name of the entry, unique within its profile. Defaults to the name of the extension. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.settings">settings</a></code> | <code>java.lang.String</code> | The setting values to use for this extension, as free-form JSON. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>></code> | Tags to assign to the profile entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.versionPolicy">versionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | Controls which extension version this entry tracks and how it adopts new releases. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `extensionId`<sup>Required</sup> <a name="extensionId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.extensionId"></a>

```java
public java.lang.String getExtensionId();
```

- *Type:* java.lang.String

The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_id | CloudextensionsProfileEntry#extension_id}

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.profileId"></a>

```java
public java.lang.String getProfileId();
```

- *Type:* java.lang.String

The identifier of the profile this entry belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#profile_id | CloudextensionsProfileEntry#profile_id}

---

##### `approve`<sup>Optional</sup> <a name="approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.approve"></a>

```java
public java.util.List<java.lang.String> getApprove();
```

- *Type:* java.util.List<java.lang.String>

The capability paths to approve.

Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#approve | CloudextensionsProfileEntry#approve}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

A description of the entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#description | CloudextensionsProfileEntry#description}

---

##### `executionRole`<sup>Optional</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.executionRole"></a>

```java
public java.lang.String getExecutionRole();
```

- *Type:* java.lang.String

The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#execution_role | CloudextensionsProfileEntry#execution_role}

---

##### `interfaces`<sup>Optional</sup> <a name="interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.interfaces"></a>

```java
public IResolvable|java.util.List<CloudextensionsProfileEntryInterfaces> getInterfaces();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>>

Options for the interfaces the extension declares, one item per interface id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interfaces | CloudextensionsProfileEntry#interfaces}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The name of the entry, unique within its profile. Defaults to the name of the extension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#name | CloudextensionsProfileEntry#name}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.settings"></a>

```java
public java.lang.String getSettings();
```

- *Type:* java.lang.String

The setting values to use for this extension, as free-form JSON.

Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#settings | CloudextensionsProfileEntry#settings}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.tags"></a>

```java
public IResolvable|java.util.List<CloudextensionsProfileEntryTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>>

Tags to assign to the profile entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#tags | CloudextensionsProfileEntry#tags}

---

##### `versionPolicy`<sup>Optional</sup> <a name="versionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.versionPolicy"></a>

```java
public CloudextensionsProfileEntryVersionPolicy getVersionPolicy();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

Controls which extension version this entry tracks and how it adopts new releases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_policy | CloudextensionsProfileEntry#version_policy}

---

### CloudextensionsProfileEntryInherited <a name="CloudextensionsProfileEntryInherited" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInherited;

CloudextensionsProfileEntryInherited.builder()
    .build();
```


### CloudextensionsProfileEntryInheritedInterfaceDefaults <a name="CloudextensionsProfileEntryInheritedInterfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedInterfaceDefaults;

CloudextensionsProfileEntryInheritedInterfaceDefaults.builder()
    .build();
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp;

CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp.builder()
    .build();
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication;

CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication.builder()
    .build();
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey;

CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey.builder()
    .build();
```


### CloudextensionsProfileEntryInterfaces <a name="CloudextensionsProfileEntryInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfaces;

CloudextensionsProfileEntryInterfaces.builder()
//  .http(CloudextensionsProfileEntryInterfacesHttp)
//  .interfaceId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | Options for an HTTP interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.interfaceId">interfaceId</a></code> | <code>java.lang.String</code> | The id of an interface the extension declares. |

---

##### `http`<sup>Optional</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.http"></a>

```java
public CloudextensionsProfileEntryInterfacesHttp getHttp();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

Options for an HTTP interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#http | CloudextensionsProfileEntry#http}

---

##### `interfaceId`<sup>Optional</sup> <a name="interfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.interfaceId"></a>

```java
public java.lang.String getInterfaceId();
```

- *Type:* java.lang.String

The id of an interface the extension declares.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interface_id | CloudextensionsProfileEntry#interface_id}

---

### CloudextensionsProfileEntryInterfacesHttp <a name="CloudextensionsProfileEntryInterfacesHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesHttp;

CloudextensionsProfileEntryInterfacesHttp.builder()
//  .authentication(CloudextensionsProfileEntryInterfacesHttpAuthentication)
//  .basePath(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | How clients authenticate to the interface. When omitted, the interface uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.basePath">basePath</a></code> | <code>java.lang.String</code> | The base path the service serves the interface under, one path segment without a slash. |

---

##### `authentication`<sup>Optional</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.authentication"></a>

```java
public CloudextensionsProfileEntryInterfacesHttpAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

How clients authenticate to the interface. When omitted, the interface uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#authentication | CloudextensionsProfileEntry#authentication}

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.basePath"></a>

```java
public java.lang.String getBasePath();
```

- *Type:* java.lang.String

The base path the service serves the interface under, one path segment without a slash.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#base_path | CloudextensionsProfileEntry#base_path}

---

### CloudextensionsProfileEntryInterfacesHttpAuthentication <a name="CloudextensionsProfileEntryInterfacesHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesHttpAuthentication;

CloudextensionsProfileEntryInterfacesHttpAuthentication.builder()
//  .extensionKey(CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey)
//  .none(java.lang.Boolean|IResolvable)
//  .runtimeCredentials(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | Clients sign their requests with SigV4 using a key the service issues for the interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.none">none</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether clients may interact with the extension interface without authenticating. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.runtimeCredentials">runtimeCredentials</a></code> | <code>java.lang.String</code> | Clients sign their requests with SigV4 using the AWS credentials the runtime holds. |

---

##### `extensionKey`<sup>Optional</sup> <a name="extensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.extensionKey"></a>

```java
public CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey getExtensionKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

Clients sign their requests with SigV4 using a key the service issues for the interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_key | CloudextensionsProfileEntry#extension_key}

---

##### `none`<sup>Optional</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.none"></a>

```java
public java.lang.Boolean|IResolvable getNone();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether clients may interact with the extension interface without authenticating.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#none | CloudextensionsProfileEntry#none}

---

##### `runtimeCredentials`<sup>Optional</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.runtimeCredentials"></a>

```java
public java.lang.String getRuntimeCredentials();
```

- *Type:* java.lang.String

Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#runtime_credentials | CloudextensionsProfileEntry#runtime_credentials}

---

### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey;

CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.builder()
//  .accessKeyId(java.lang.String)
//  .secretKey(CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.accessKeyId">accessKeyId</a></code> | <code>java.lang.String</code> | The service-generated access key id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.secretKey">secretKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | The secret key, supplied inline or by reference to a Secrets Manager secret. |

---

##### `accessKeyId`<sup>Optional</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.accessKeyId"></a>

```java
public java.lang.String getAccessKeyId();
```

- *Type:* java.lang.String

The service-generated access key id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#access_key_id | CloudextensionsProfileEntry#access_key_id}

---

##### `secretKey`<sup>Optional</sup> <a name="secretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.secretKey"></a>

```java
public CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey getSecretKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

The secret key, supplied inline or by reference to a Secrets Manager secret.

Omit it to have the service generate one.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#secret_key | CloudextensionsProfileEntry#secret_key}

---

### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey;

CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.builder()
//  .literal(java.lang.String)
//  .reference(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.literal">literal</a></code> | <code>java.lang.String</code> | The secret key value supplied inline. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.reference">reference</a></code> | <code>java.lang.String</code> | The ARN of a Secrets Manager secret holding the secret key. |

---

##### `literal`<sup>Optional</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.literal"></a>

```java
public java.lang.String getLiteral();
```

- *Type:* java.lang.String

The secret key value supplied inline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#literal | CloudextensionsProfileEntry#literal}

---

##### `reference`<sup>Optional</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.reference"></a>

```java
public java.lang.String getReference();
```

- *Type:* java.lang.String

The ARN of a Secrets Manager secret holding the secret key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#reference | CloudextensionsProfileEntry#reference}

---

### CloudextensionsProfileEntryTags <a name="CloudextensionsProfileEntryTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryTags;

CloudextensionsProfileEntryTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.key">key</a></code> | <code>java.lang.String</code> | The key of the tag. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.value">value</a></code> | <code>java.lang.String</code> | The value of the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The key of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#key | CloudextensionsProfileEntry#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#value | CloudextensionsProfileEntry#value}

---

### CloudextensionsProfileEntryVersionPolicy <a name="CloudextensionsProfileEntryVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryVersionPolicy;

CloudextensionsProfileEntryVersionPolicy.builder()
//  .updateStrategy(java.lang.String)
//  .versionSelector(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.updateStrategy">updateStrategy</a></code> | <code>java.lang.String</code> | The update strategy to use when a new extension version is available. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.versionSelector">versionSelector</a></code> | <code>java.lang.String</code> | An optional version selector that constrains which extension versions are eligible. |

---

##### `updateStrategy`<sup>Optional</sup> <a name="updateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.updateStrategy"></a>

```java
public java.lang.String getUpdateStrategy();
```

- *Type:* java.lang.String

The update strategy to use when a new extension version is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#update_strategy | CloudextensionsProfileEntry#update_strategy}

---

##### `versionSelector`<sup>Optional</sup> <a name="versionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.versionSelector"></a>

```java
public java.lang.String getVersionSelector();
```

- *Type:* java.lang.String

An optional version selector that constrains which extension versions are eligible.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_selector | CloudextensionsProfileEntry#version_selector}

---

## Classes <a name="Classes" id="Classes"></a>

### CloudextensionsProfileEntryApprovedAwsOutputReference <a name="CloudextensionsProfileEntryApprovedAwsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApprovedAwsOutputReference;

new CloudextensionsProfileEntryApprovedAwsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.services">services</a></code> | <code>io.cdktn.cdktn.StringListMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws">CloudextensionsProfileEntryApprovedAws</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `services`<sup>Required</sup> <a name="services" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.services"></a>

```java
public StringListMap getServices();
```

- *Type:* io.cdktn.cdktn.StringListMap

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryApprovedAws getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws">CloudextensionsProfileEntryApprovedAws</a>

---


### CloudextensionsProfileEntryApprovedExecOutputReference <a name="CloudextensionsProfileEntryApprovedExecOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApprovedExecOutputReference;

new CloudextensionsProfileEntryApprovedExecOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.args">args</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.command">command</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds">timeoutInSeconds</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec">CloudextensionsProfileEntryApprovedExec</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `args`<sup>Required</sup> <a name="args" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.args"></a>

```java
public java.util.List<java.lang.String> getArgs();
```

- *Type:* java.util.List<java.lang.String>

---

##### `command`<sup>Required</sup> <a name="command" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.command"></a>

```java
public java.lang.String getCommand();
```

- *Type:* java.lang.String

---

##### `timeoutInSeconds`<sup>Required</sup> <a name="timeoutInSeconds" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds"></a>

```java
public java.lang.Number getTimeoutInSeconds();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryApprovedExec getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec">CloudextensionsProfileEntryApprovedExec</a>

---


### CloudextensionsProfileEntryApprovedFilesystemOutputReference <a name="CloudextensionsProfileEntryApprovedFilesystemOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApprovedFilesystemOutputReference;

new CloudextensionsProfileEntryApprovedFilesystemOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode">accessMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode">createMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory">directory</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths">paths</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem">CloudextensionsProfileEntryApprovedFilesystem</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessMode`<sup>Required</sup> <a name="accessMode" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode"></a>

```java
public java.lang.String getAccessMode();
```

- *Type:* java.lang.String

---

##### `createMode`<sup>Required</sup> <a name="createMode" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode"></a>

```java
public java.lang.String getCreateMode();
```

- *Type:* java.lang.String

---

##### `directory`<sup>Required</sup> <a name="directory" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory"></a>

```java
public java.lang.String getDirectory();
```

- *Type:* java.lang.String

---

##### `paths`<sup>Required</sup> <a name="paths" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths"></a>

```java
public java.util.List<java.lang.String> getPaths();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryApprovedFilesystem getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem">CloudextensionsProfileEntryApprovedFilesystem</a>

---


### CloudextensionsProfileEntryApprovedMap <a name="CloudextensionsProfileEntryApprovedMap" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApprovedMap;

new CloudextensionsProfileEntryApprovedMap(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get">get</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get"></a>

```java
public CloudextensionsProfileEntryApprovedOutputReference get(java.lang.String key)
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get.parameter.key"></a>

- *Type:* java.lang.String

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### CloudextensionsProfileEntryApprovedOutputReference <a name="CloudextensionsProfileEntryApprovedOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryApprovedOutputReference;

new CloudextensionsProfileEntryApprovedOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.String complexObjectKey);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey">complexObjectKey</a></code> | <code>java.lang.String</code> | the key of this item in the map. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectKey`<sup>Required</sup> <a name="complexObjectKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* java.lang.String

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.aws">aws</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference">CloudextensionsProfileEntryApprovedAwsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.exec">exec</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference">CloudextensionsProfileEntryApprovedExecOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.filesystem">filesystem</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference">CloudextensionsProfileEntryApprovedFilesystemOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved">CloudextensionsProfileEntryApproved</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `aws`<sup>Required</sup> <a name="aws" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.aws"></a>

```java
public CloudextensionsProfileEntryApprovedAwsOutputReference getAws();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference">CloudextensionsProfileEntryApprovedAwsOutputReference</a>

---

##### `exec`<sup>Required</sup> <a name="exec" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.exec"></a>

```java
public CloudextensionsProfileEntryApprovedExecOutputReference getExec();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference">CloudextensionsProfileEntryApprovedExecOutputReference</a>

---

##### `filesystem`<sup>Required</sup> <a name="filesystem" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.filesystem"></a>

```java
public CloudextensionsProfileEntryApprovedFilesystemOutputReference getFilesystem();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference">CloudextensionsProfileEntryApprovedFilesystemOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryApproved getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved">CloudextensionsProfileEntryApproved</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```java
public java.lang.String getAccessKeyId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none">none</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">runtimeCredentials</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `extensionKey`<sup>Required</sup> <a name="extensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```java
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference getExtensionKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```java
public IResolvable getNone();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `runtimeCredentials`<sup>Required</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```java
public java.lang.String getRuntimeCredentials();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```java
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference;

new CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults">CloudextensionsProfileEntryInheritedInterfaceDefaults</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http"></a>

```java
public CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference getHttp();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryInheritedInterfaceDefaults getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults">CloudextensionsProfileEntryInheritedInterfaceDefaults</a>

---


### CloudextensionsProfileEntryInheritedOutputReference <a name="CloudextensionsProfileEntryInheritedOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInheritedOutputReference;

new CloudextensionsProfileEntryInheritedOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.executionRole">executionRole</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults">interfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited">CloudextensionsProfileEntryInherited</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `executionRole`<sup>Required</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.executionRole"></a>

```java
public java.lang.String getExecutionRole();
```

- *Type:* java.lang.String

---

##### `interfaceDefaults`<sup>Required</sup> <a name="interfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults"></a>

```java
public CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference getInterfaceDefaults();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.internalValue"></a>

```java
public CloudextensionsProfileEntryInherited getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited">CloudextensionsProfileEntryInherited</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference;

new CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey">putSecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetAccessKeyId">resetAccessKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetSecretKey">resetSecretKey</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putSecretKey` <a name="putSecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey"></a>

```java
public void putSecretKey(CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---

##### `resetAccessKeyId` <a name="resetAccessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetAccessKeyId"></a>

```java
public void resetAccessKeyId()
```

##### `resetSecretKey` <a name="resetSecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetSecretKey"></a>

```java
public void resetSecretKey()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey">secretKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyIdInput">accessKeyIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput">secretKeyInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `secretKey`<sup>Required</sup> <a name="secretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```java
public CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference getSecretKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `accessKeyIdInput`<sup>Optional</sup> <a name="accessKeyIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyIdInput"></a>

```java
public java.lang.String getAccessKeyIdInput();
```

- *Type:* java.lang.String

---

##### `secretKeyInput`<sup>Optional</sup> <a name="secretKeyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey getSecretKeyInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```java
public java.lang.String getAccessKeyId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference;

new CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral">resetLiteral</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference">resetReference</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLiteral` <a name="resetLiteral" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral"></a>

```java
public void resetLiteral()
```

##### `resetReference` <a name="resetReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference"></a>

```java
public void resetReference()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput">literalInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput">referenceInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">literal</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">reference</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `literalInput`<sup>Optional</sup> <a name="literalInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput"></a>

```java
public java.lang.String getLiteralInput();
```

- *Type:* java.lang.String

---

##### `referenceInput`<sup>Optional</sup> <a name="referenceInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput"></a>

```java
public java.lang.String getReferenceInput();
```

- *Type:* java.lang.String

---

##### `literal`<sup>Required</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```java
public java.lang.String getLiteral();
```

- *Type:* java.lang.String

---

##### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```java
public java.lang.String getReference();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference;

new CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey">putExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetExtensionKey">resetExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetNone">resetNone</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetRuntimeCredentials">resetRuntimeCredentials</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putExtensionKey` <a name="putExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey"></a>

```java
public void putExtensionKey(CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---

##### `resetExtensionKey` <a name="resetExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetExtensionKey"></a>

```java
public void resetExtensionKey()
```

##### `resetNone` <a name="resetNone" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetNone"></a>

```java
public void resetNone()
```

##### `resetRuntimeCredentials` <a name="resetRuntimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetRuntimeCredentials"></a>

```java
public void resetRuntimeCredentials()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKeyInput">extensionKeyInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.noneInput">noneInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentialsInput">runtimeCredentialsInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none">none</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials">runtimeCredentials</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `extensionKey`<sup>Required</sup> <a name="extensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey"></a>

```java
public CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference getExtensionKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `extensionKeyInput`<sup>Optional</sup> <a name="extensionKeyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKeyInput"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey getExtensionKeyInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---

##### `noneInput`<sup>Optional</sup> <a name="noneInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.noneInput"></a>

```java
public java.lang.Boolean|IResolvable getNoneInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `runtimeCredentialsInput`<sup>Optional</sup> <a name="runtimeCredentialsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentialsInput"></a>

```java
public java.lang.String getRuntimeCredentialsInput();
```

- *Type:* java.lang.String

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none"></a>

```java
public java.lang.Boolean|IResolvable getNone();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `runtimeCredentials`<sup>Required</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```java
public java.lang.String getRuntimeCredentials();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---


### CloudextensionsProfileEntryInterfacesHttpOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesHttpOutputReference;

new CloudextensionsProfileEntryInterfacesHttpOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetAuthentication">resetAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetBasePath">resetBasePath</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication"></a>

```java
public void putAuthentication(CloudextensionsProfileEntryInterfacesHttpAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---

##### `resetAuthentication` <a name="resetAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetAuthentication"></a>

```java
public void resetAuthentication()
```

##### `resetBasePath` <a name="resetBasePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetBasePath"></a>

```java
public void resetBasePath()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePathInput">basePathInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath">basePath</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication"></a>

```java
public CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authenticationInput"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfacesHttpAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---

##### `basePathInput`<sup>Optional</sup> <a name="basePathInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePathInput"></a>

```java
public java.lang.String getBasePathInput();
```

- *Type:* java.lang.String

---

##### `basePath`<sup>Required</sup> <a name="basePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath"></a>

```java
public java.lang.String getBasePath();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfacesHttp getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---


### CloudextensionsProfileEntryInterfacesList <a name="CloudextensionsProfileEntryInterfacesList" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesList;

new CloudextensionsProfileEntryInterfacesList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get"></a>

```java
public CloudextensionsProfileEntryInterfacesOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.internalValue"></a>

```java
public IResolvable|java.util.List<CloudextensionsProfileEntryInterfaces> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>>

---


### CloudextensionsProfileEntryInterfacesOutputReference <a name="CloudextensionsProfileEntryInterfacesOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryInterfacesOutputReference;

new CloudextensionsProfileEntryInterfacesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp">putHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetHttp">resetHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetInterfaceId">resetInterfaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putHttp` <a name="putHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp"></a>

```java
public void putHttp(CloudextensionsProfileEntryInterfacesHttp value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---

##### `resetHttp` <a name="resetHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetHttp"></a>

```java
public void resetHttp()
```

##### `resetInterfaceId` <a name="resetInterfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetInterfaceId"></a>

```java
public void resetInterfaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference">CloudextensionsProfileEntryInterfacesHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.httpInput">httpInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceIdInput">interfaceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId">interfaceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.http"></a>

```java
public CloudextensionsProfileEntryInterfacesHttpOutputReference getHttp();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference">CloudextensionsProfileEntryInterfacesHttpOutputReference</a>

---

##### `httpInput`<sup>Optional</sup> <a name="httpInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.httpInput"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfacesHttp getHttpInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---

##### `interfaceIdInput`<sup>Optional</sup> <a name="interfaceIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceIdInput"></a>

```java
public java.lang.String getInterfaceIdInput();
```

- *Type:* java.lang.String

---

##### `interfaceId`<sup>Required</sup> <a name="interfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId"></a>

```java
public java.lang.String getInterfaceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudextensionsProfileEntryInterfaces getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>

---


### CloudextensionsProfileEntryTagsList <a name="CloudextensionsProfileEntryTagsList" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryTagsList;

new CloudextensionsProfileEntryTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get"></a>

```java
public CloudextensionsProfileEntryTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<CloudextensionsProfileEntryTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>>

---


### CloudextensionsProfileEntryTagsOutputReference <a name="CloudextensionsProfileEntryTagsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryTagsOutputReference;

new CloudextensionsProfileEntryTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudextensionsProfileEntryTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>

---


### CloudextensionsProfileEntryVersionPolicyOutputReference <a name="CloudextensionsProfileEntryVersionPolicyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudextensions_profile_entry.CloudextensionsProfileEntryVersionPolicyOutputReference;

new CloudextensionsProfileEntryVersionPolicyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetUpdateStrategy">resetUpdateStrategy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetVersionSelector">resetVersionSelector</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetUpdateStrategy` <a name="resetUpdateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetUpdateStrategy"></a>

```java
public void resetUpdateStrategy()
```

##### `resetVersionSelector` <a name="resetVersionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetVersionSelector"></a>

```java
public void resetVersionSelector()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategyInput">updateStrategyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelectorInput">versionSelectorInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy">updateStrategy</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector">versionSelector</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `updateStrategyInput`<sup>Optional</sup> <a name="updateStrategyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategyInput"></a>

```java
public java.lang.String getUpdateStrategyInput();
```

- *Type:* java.lang.String

---

##### `versionSelectorInput`<sup>Optional</sup> <a name="versionSelectorInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelectorInput"></a>

```java
public java.lang.String getVersionSelectorInput();
```

- *Type:* java.lang.String

---

##### `updateStrategy`<sup>Required</sup> <a name="updateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy"></a>

```java
public java.lang.String getUpdateStrategy();
```

- *Type:* java.lang.String

---

##### `versionSelector`<sup>Required</sup> <a name="versionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector"></a>

```java
public java.lang.String getVersionSelector();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudextensionsProfileEntryVersionPolicy getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---



