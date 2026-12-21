# `s3TablesStorageLens` Submodule <a name="`s3TablesStorageLens` Submodule" id="@cdktn/provider-awscc.s3TablesStorageLens"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### S3TablesStorageLens <a name="S3TablesStorageLens" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens awscc_s3tables_storage_lens}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLens;

S3TablesStorageLens.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .advancedMetricsCategories(java.util.List<java.lang.String>)
    .isEnabled(java.lang.Boolean|IResolvable)
    .storageLensConfigurationId(java.lang.String)
//  .awsOrg(S3TablesStorageLensAwsOrg)
//  .dataExport(S3TablesStorageLensDataExport)
//  .exclude(S3TablesStorageLensExclude)
//  .include(S3TablesStorageLensInclude)
//  .tags(IResolvable|java.util.List<S3TablesStorageLensTags>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.advancedMetricsCategories">advancedMetricsCategories</a></code> | <code>java.util.List<java.lang.String></code> | The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether the Storage Lens configuration is enabled. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.storageLensConfigurationId">storageLensConfigurationId</a></code> | <code>java.lang.String</code> | The customer-provided identifier of the Storage Lens configuration. Unique within the account and region. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.awsOrg">awsOrg</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | Specifies the AWS Organization for an organization-level Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.dataExport">dataExport</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | Specifies where Storage Lens metrics are exported. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>></code> | User tags (key-value pairs) to associate with the Storage Lens configuration. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `advancedMetricsCategories`<sup>Required</sup> <a name="advancedMetricsCategories" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.advancedMetricsCategories"></a>

- *Type:* java.util.List<java.lang.String>

The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#advanced_metrics_categories S3TablesStorageLens#advanced_metrics_categories}

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.isEnabled"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether the Storage Lens configuration is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

##### `storageLensConfigurationId`<sup>Required</sup> <a name="storageLensConfigurationId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.storageLensConfigurationId"></a>

- *Type:* java.lang.String

The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_configuration_id S3TablesStorageLens#storage_lens_configuration_id}

---

##### `awsOrg`<sup>Optional</sup> <a name="awsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.awsOrg"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

Specifies the AWS Organization for an organization-level Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#aws_org S3TablesStorageLens#aws_org}

---

##### `dataExport`<sup>Optional</sup> <a name="dataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.dataExport"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

Specifies where Storage Lens metrics are exported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#data_export S3TablesStorageLens#data_export}

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.exclude"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

Specifies a set of table buckets and regions that scope the Storage Lens configuration.

Include and Exclude cannot both be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#exclude S3TablesStorageLens#exclude}

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.include"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

Specifies a set of table buckets and regions that scope the Storage Lens configuration.

Include and Exclude cannot both be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#include S3TablesStorageLens#include}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>>

User tags (key-value pairs) to associate with the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#tags S3TablesStorageLens#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg">putAwsOrg</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport">putDataExport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude">putExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude">putInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetAwsOrg">resetAwsOrg</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetDataExport">resetDataExport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetExclude">resetExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetInclude">resetInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAwsOrg` <a name="putAwsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg"></a>

```java
public void putAwsOrg(S3TablesStorageLensAwsOrg value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

---

##### `putDataExport` <a name="putDataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport"></a>

```java
public void putDataExport(S3TablesStorageLensDataExport value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

---

##### `putExclude` <a name="putExclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude"></a>

```java
public void putExclude(S3TablesStorageLensExclude value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

---

##### `putInclude` <a name="putInclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude"></a>

```java
public void putInclude(S3TablesStorageLensInclude value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<S3TablesStorageLensTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>>

---

##### `resetAwsOrg` <a name="resetAwsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetAwsOrg"></a>

```java
public void resetAwsOrg()
```

##### `resetDataExport` <a name="resetDataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetDataExport"></a>

```java
public void resetDataExport()
```

##### `resetExclude` <a name="resetExclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetExclude"></a>

```java
public void resetExclude()
```

##### `resetInclude` <a name="resetInclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetInclude"></a>

```java
public void resetInclude()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetTags"></a>

```java
public void resetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a S3TablesStorageLens resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isConstruct"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLens;

S3TablesStorageLens.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLens;

S3TablesStorageLens.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLens;

S3TablesStorageLens.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLens;

S3TablesStorageLens.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),S3TablesStorageLens.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a S3TablesStorageLens resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the S3TablesStorageLens to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing S3TablesStorageLens that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the S3TablesStorageLens to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrg">awsOrg</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference">S3TablesStorageLensAwsOrgOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExport">dataExport</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference">S3TablesStorageLensDataExportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference">S3TablesStorageLensExcludeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference">S3TablesStorageLensIncludeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensArn">storageLensArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList">S3TablesStorageLensTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategoriesInput">advancedMetricsCategoriesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrgInput">awsOrgInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExportInput">dataExportInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.excludeInput">excludeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.includeInput">includeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationIdInput">storageLensConfigurationIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategories">advancedMetricsCategories</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationId">storageLensConfigurationId</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `awsOrg`<sup>Required</sup> <a name="awsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrg"></a>

```java
public S3TablesStorageLensAwsOrgOutputReference getAwsOrg();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference">S3TablesStorageLensAwsOrgOutputReference</a>

---

##### `dataExport`<sup>Required</sup> <a name="dataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExport"></a>

```java
public S3TablesStorageLensDataExportOutputReference getDataExport();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference">S3TablesStorageLensDataExportOutputReference</a>

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.exclude"></a>

```java
public S3TablesStorageLensExcludeOutputReference getExclude();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference">S3TablesStorageLensExcludeOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.include"></a>

```java
public S3TablesStorageLensIncludeOutputReference getInclude();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference">S3TablesStorageLensIncludeOutputReference</a>

---

##### `storageLensArn`<sup>Required</sup> <a name="storageLensArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensArn"></a>

```java
public java.lang.String getStorageLensArn();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tags"></a>

```java
public S3TablesStorageLensTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList">S3TablesStorageLensTagsList</a>

---

##### `advancedMetricsCategoriesInput`<sup>Optional</sup> <a name="advancedMetricsCategoriesInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategoriesInput"></a>

```java
public java.util.List<java.lang.String> getAdvancedMetricsCategoriesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `awsOrgInput`<sup>Optional</sup> <a name="awsOrgInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrgInput"></a>

```java
public IResolvable|S3TablesStorageLensAwsOrg getAwsOrgInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

---

##### `dataExportInput`<sup>Optional</sup> <a name="dataExportInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExportInput"></a>

```java
public IResolvable|S3TablesStorageLensDataExport getDataExportInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

---

##### `excludeInput`<sup>Optional</sup> <a name="excludeInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.excludeInput"></a>

```java
public IResolvable|S3TablesStorageLensExclude getExcludeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

---

##### `includeInput`<sup>Optional</sup> <a name="includeInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.includeInput"></a>

```java
public IResolvable|S3TablesStorageLensInclude getIncludeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `storageLensConfigurationIdInput`<sup>Optional</sup> <a name="storageLensConfigurationIdInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationIdInput"></a>

```java
public java.lang.String getStorageLensConfigurationIdInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tagsInput"></a>

```java
public IResolvable|java.util.List<S3TablesStorageLensTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>>

---

##### `advancedMetricsCategories`<sup>Required</sup> <a name="advancedMetricsCategories" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategories"></a>

```java
public java.util.List<java.lang.String> getAdvancedMetricsCategories();
```

- *Type:* java.util.List<java.lang.String>

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `storageLensConfigurationId`<sup>Required</sup> <a name="storageLensConfigurationId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationId"></a>

```java
public java.lang.String getStorageLensConfigurationId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### S3TablesStorageLensAwsOrg <a name="S3TablesStorageLensAwsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensAwsOrg;

S3TablesStorageLensAwsOrg.builder()
//  .arn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.property.arn">arn</a></code> | <code>java.lang.String</code> | The ARN of the AWS Organization. |

---

##### `arn`<sup>Optional</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

The ARN of the AWS Organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}

---

### S3TablesStorageLensConfig <a name="S3TablesStorageLensConfig" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensConfig;

S3TablesStorageLensConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .advancedMetricsCategories(java.util.List<java.lang.String>)
    .isEnabled(java.lang.Boolean|IResolvable)
    .storageLensConfigurationId(java.lang.String)
//  .awsOrg(S3TablesStorageLensAwsOrg)
//  .dataExport(S3TablesStorageLensDataExport)
//  .exclude(S3TablesStorageLensExclude)
//  .include(S3TablesStorageLensInclude)
//  .tags(IResolvable|java.util.List<S3TablesStorageLensTags>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.advancedMetricsCategories">advancedMetricsCategories</a></code> | <code>java.util.List<java.lang.String></code> | The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether the Storage Lens configuration is enabled. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.storageLensConfigurationId">storageLensConfigurationId</a></code> | <code>java.lang.String</code> | The customer-provided identifier of the Storage Lens configuration. Unique within the account and region. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.awsOrg">awsOrg</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | Specifies the AWS Organization for an organization-level Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dataExport">dataExport</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | Specifies where Storage Lens metrics are exported. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>></code> | User tags (key-value pairs) to associate with the Storage Lens configuration. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `advancedMetricsCategories`<sup>Required</sup> <a name="advancedMetricsCategories" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.advancedMetricsCategories"></a>

```java
public java.util.List<java.lang.String> getAdvancedMetricsCategories();
```

- *Type:* java.util.List<java.lang.String>

The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#advanced_metrics_categories S3TablesStorageLens#advanced_metrics_categories}

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether the Storage Lens configuration is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

##### `storageLensConfigurationId`<sup>Required</sup> <a name="storageLensConfigurationId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.storageLensConfigurationId"></a>

```java
public java.lang.String getStorageLensConfigurationId();
```

- *Type:* java.lang.String

The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_configuration_id S3TablesStorageLens#storage_lens_configuration_id}

---

##### `awsOrg`<sup>Optional</sup> <a name="awsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.awsOrg"></a>

```java
public S3TablesStorageLensAwsOrg getAwsOrg();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

Specifies the AWS Organization for an organization-level Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#aws_org S3TablesStorageLens#aws_org}

---

##### `dataExport`<sup>Optional</sup> <a name="dataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dataExport"></a>

```java
public S3TablesStorageLensDataExport getDataExport();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

Specifies where Storage Lens metrics are exported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#data_export S3TablesStorageLens#data_export}

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.exclude"></a>

```java
public S3TablesStorageLensExclude getExclude();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

Specifies a set of table buckets and regions that scope the Storage Lens configuration.

Include and Exclude cannot both be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#exclude S3TablesStorageLens#exclude}

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.include"></a>

```java
public S3TablesStorageLensInclude getInclude();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

Specifies a set of table buckets and regions that scope the Storage Lens configuration.

Include and Exclude cannot both be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#include S3TablesStorageLens#include}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.tags"></a>

```java
public IResolvable|java.util.List<S3TablesStorageLensTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>>

User tags (key-value pairs) to associate with the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#tags S3TablesStorageLens#tags}

---

### S3TablesStorageLensDataExport <a name="S3TablesStorageLensDataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExport;

S3TablesStorageLensDataExport.builder()
//  .cloudwatchMetrics(S3TablesStorageLensDataExportCloudwatchMetrics)
//  .s3BucketDestination(S3TablesStorageLensDataExportS3BucketDestination)
//  .storageLensTableDestination(S3TablesStorageLensDataExportStorageLensTableDestination)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.cloudwatchMetrics">cloudwatchMetrics</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | Specifies whether Storage Lens metrics are published to CloudWatch. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.s3BucketDestination">s3BucketDestination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | Specifies the general purpose S3 bucket destination for the Storage Lens metrics export. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.storageLensTableDestination">storageLensTableDestination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | Specifies whether Storage Lens metrics are exported to S3 Tables in the account. |

---

##### `cloudwatchMetrics`<sup>Optional</sup> <a name="cloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.cloudwatchMetrics"></a>

```java
public S3TablesStorageLensDataExportCloudwatchMetrics getCloudwatchMetrics();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

Specifies whether Storage Lens metrics are published to CloudWatch.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#cloudwatch_metrics S3TablesStorageLens#cloudwatch_metrics}

---

##### `s3BucketDestination`<sup>Optional</sup> <a name="s3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.s3BucketDestination"></a>

```java
public S3TablesStorageLensDataExportS3BucketDestination getS3BucketDestination();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

Specifies the general purpose S3 bucket destination for the Storage Lens metrics export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#s3_bucket_destination S3TablesStorageLens#s3_bucket_destination}

---

##### `storageLensTableDestination`<sup>Optional</sup> <a name="storageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.storageLensTableDestination"></a>

```java
public S3TablesStorageLensDataExportStorageLensTableDestination getStorageLensTableDestination();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

Specifies whether Storage Lens metrics are exported to S3 Tables in the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_table_destination S3TablesStorageLens#storage_lens_table_destination}

---

### S3TablesStorageLensDataExportCloudwatchMetrics <a name="S3TablesStorageLensDataExportCloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportCloudwatchMetrics;

S3TablesStorageLensDataExportCloudwatchMetrics.builder()
//  .isEnabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether CloudWatch publishing is enabled. |

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether CloudWatch publishing is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

### S3TablesStorageLensDataExportS3BucketDestination <a name="S3TablesStorageLensDataExportS3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportS3BucketDestination;

S3TablesStorageLensDataExportS3BucketDestination.builder()
//  .accountId(java.lang.String)
//  .arn(java.lang.String)
//  .encryption(S3TablesStorageLensDataExportS3BucketDestinationEncryption)
//  .format(java.lang.String)
//  .outputSchemaVersion(java.lang.String)
//  .prefix(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.accountId">accountId</a></code> | <code>java.lang.String</code> | The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.arn">arn</a></code> | <code>java.lang.String</code> | The ARN of the destination bucket. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | Specifies encryption settings for an export destination. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.format">format</a></code> | <code>java.lang.String</code> | The export format. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.outputSchemaVersion">outputSchemaVersion</a></code> | <code>java.lang.String</code> | The schema version of the export file. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.prefix">prefix</a></code> | <code>java.lang.String</code> | The prefix under which the export is written. |

---

##### `accountId`<sup>Optional</sup> <a name="accountId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.accountId"></a>

```java
public java.lang.String getAccountId();
```

- *Type:* java.lang.String

The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#account_id S3TablesStorageLens#account_id}

---

##### `arn`<sup>Optional</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

The ARN of the destination bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.encryption"></a>

```java
public S3TablesStorageLensDataExportS3BucketDestinationEncryption getEncryption();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

Specifies encryption settings for an export destination.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}

---

##### `format`<sup>Optional</sup> <a name="format" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.format"></a>

```java
public java.lang.String getFormat();
```

- *Type:* java.lang.String

The export format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#format S3TablesStorageLens#format}

---

##### `outputSchemaVersion`<sup>Optional</sup> <a name="outputSchemaVersion" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.outputSchemaVersion"></a>

```java
public java.lang.String getOutputSchemaVersion();
```

- *Type:* java.lang.String

The schema version of the export file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#output_schema_version S3TablesStorageLens#output_schema_version}

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.prefix"></a>

```java
public java.lang.String getPrefix();
```

- *Type:* java.lang.String

The prefix under which the export is written.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#prefix S3TablesStorageLens#prefix}

---

### S3TablesStorageLensDataExportS3BucketDestinationEncryption <a name="S3TablesStorageLensDataExportS3BucketDestinationEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportS3BucketDestinationEncryption;

S3TablesStorageLensDataExportS3BucketDestinationEncryption.builder()
//  .kmsKeyArn(java.lang.String)
//  .sseAlgorithm(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.kmsKeyArn">kmsKeyArn</a></code> | <code>java.lang.String</code> | ARN of the KMS key to use for encryption. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.sseAlgorithm">sseAlgorithm</a></code> | <code>java.lang.String</code> | Server-side encryption algorithm. |

---

##### `kmsKeyArn`<sup>Optional</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.kmsKeyArn"></a>

```java
public java.lang.String getKmsKeyArn();
```

- *Type:* java.lang.String

ARN of the KMS key to use for encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}

---

##### `sseAlgorithm`<sup>Optional</sup> <a name="sseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.sseAlgorithm"></a>

```java
public java.lang.String getSseAlgorithm();
```

- *Type:* java.lang.String

Server-side encryption algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}

---

### S3TablesStorageLensDataExportStorageLensTableDestination <a name="S3TablesStorageLensDataExportStorageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportStorageLensTableDestination;

S3TablesStorageLensDataExportStorageLensTableDestination.builder()
//  .encryption(S3TablesStorageLensDataExportStorageLensTableDestinationEncryption)
//  .isEnabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | Specifies encryption settings for an export destination. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether the S3 Tables export is enabled. |

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.encryption"></a>

```java
public S3TablesStorageLensDataExportStorageLensTableDestinationEncryption getEncryption();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

Specifies encryption settings for an export destination.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether the S3 Tables export is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

### S3TablesStorageLensDataExportStorageLensTableDestinationEncryption <a name="S3TablesStorageLensDataExportStorageLensTableDestinationEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption;

S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.builder()
//  .kmsKeyArn(java.lang.String)
//  .sseAlgorithm(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.kmsKeyArn">kmsKeyArn</a></code> | <code>java.lang.String</code> | ARN of the KMS key to use for encryption. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.sseAlgorithm">sseAlgorithm</a></code> | <code>java.lang.String</code> | Server-side encryption algorithm. |

---

##### `kmsKeyArn`<sup>Optional</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.kmsKeyArn"></a>

```java
public java.lang.String getKmsKeyArn();
```

- *Type:* java.lang.String

ARN of the KMS key to use for encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}

---

##### `sseAlgorithm`<sup>Optional</sup> <a name="sseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.sseAlgorithm"></a>

```java
public java.lang.String getSseAlgorithm();
```

- *Type:* java.lang.String

Server-side encryption algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}

---

### S3TablesStorageLensExclude <a name="S3TablesStorageLensExclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensExclude;

S3TablesStorageLensExclude.builder()
//  .regions(java.util.List<java.lang.String>)
//  .tableBuckets(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | The list of AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.tableBuckets">tableBuckets</a></code> | <code>java.util.List<java.lang.String></code> | The list of table bucket ARNs. |

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.regions"></a>

```java
public java.util.List<java.lang.String> getRegions();
```

- *Type:* java.util.List<java.lang.String>

The list of AWS Regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}

---

##### `tableBuckets`<sup>Optional</sup> <a name="tableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.tableBuckets"></a>

```java
public java.util.List<java.lang.String> getTableBuckets();
```

- *Type:* java.util.List<java.lang.String>

The list of table bucket ARNs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}

---

### S3TablesStorageLensInclude <a name="S3TablesStorageLensInclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensInclude;

S3TablesStorageLensInclude.builder()
//  .regions(java.util.List<java.lang.String>)
//  .tableBuckets(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | The list of AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.tableBuckets">tableBuckets</a></code> | <code>java.util.List<java.lang.String></code> | The list of table bucket ARNs. |

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.regions"></a>

```java
public java.util.List<java.lang.String> getRegions();
```

- *Type:* java.util.List<java.lang.String>

The list of AWS Regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}

---

##### `tableBuckets`<sup>Optional</sup> <a name="tableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.tableBuckets"></a>

```java
public java.util.List<java.lang.String> getTableBuckets();
```

- *Type:* java.util.List<java.lang.String>

The list of table bucket ARNs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}

---

### S3TablesStorageLensTags <a name="S3TablesStorageLensTags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensTags;

S3TablesStorageLensTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.key">key</a></code> | <code>java.lang.String</code> | Tag key must be between 1 to 128 characters in length. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.value">value</a></code> | <code>java.lang.String</code> | Tag value must be between 0 to 256 characters in length. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Tag key must be between 1 to 128 characters in length.

Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Tag value must be between 0 to 256 characters in length.

Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and

---

## Classes <a name="Classes" id="Classes"></a>

### S3TablesStorageLensAwsOrgOutputReference <a name="S3TablesStorageLensAwsOrgOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensAwsOrgOutputReference;

new S3TablesStorageLensAwsOrgOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resetArn">resetArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetArn` <a name="resetArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resetArn"></a>

```java
public void resetArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arnInput">arnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `arnInput`<sup>Optional</sup> <a name="arnInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arnInput"></a>

```java
public java.lang.String getArnInput();
```

- *Type:* java.lang.String

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensAwsOrg getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

---


### S3TablesStorageLensDataExportCloudwatchMetricsOutputReference <a name="S3TablesStorageLensDataExportCloudwatchMetricsOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference;

new S3TablesStorageLensDataExportCloudwatchMetricsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensDataExportCloudwatchMetrics getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

---


### S3TablesStorageLensDataExportOutputReference <a name="S3TablesStorageLensDataExportOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportOutputReference;

new S3TablesStorageLensDataExportOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics">putCloudwatchMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination">putS3BucketDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination">putStorageLensTableDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetCloudwatchMetrics">resetCloudwatchMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetS3BucketDestination">resetS3BucketDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetStorageLensTableDestination">resetStorageLensTableDestination</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchMetrics` <a name="putCloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics"></a>

```java
public void putCloudwatchMetrics(S3TablesStorageLensDataExportCloudwatchMetrics value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

---

##### `putS3BucketDestination` <a name="putS3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination"></a>

```java
public void putS3BucketDestination(S3TablesStorageLensDataExportS3BucketDestination value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

---

##### `putStorageLensTableDestination` <a name="putStorageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination"></a>

```java
public void putStorageLensTableDestination(S3TablesStorageLensDataExportStorageLensTableDestination value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

---

##### `resetCloudwatchMetrics` <a name="resetCloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetCloudwatchMetrics"></a>

```java
public void resetCloudwatchMetrics()
```

##### `resetS3BucketDestination` <a name="resetS3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetS3BucketDestination"></a>

```java
public void resetS3BucketDestination()
```

##### `resetStorageLensTableDestination` <a name="resetStorageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetStorageLensTableDestination"></a>

```java
public void resetStorageLensTableDestination()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetrics">cloudwatchMetrics</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference">S3TablesStorageLensDataExportCloudwatchMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestination">s3BucketDestination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference">S3TablesStorageLensDataExportS3BucketDestinationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestination">storageLensTableDestination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetricsInput">cloudwatchMetricsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestinationInput">s3BucketDestinationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestinationInput">storageLensTableDestinationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cloudwatchMetrics`<sup>Required</sup> <a name="cloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetrics"></a>

```java
public S3TablesStorageLensDataExportCloudwatchMetricsOutputReference getCloudwatchMetrics();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference">S3TablesStorageLensDataExportCloudwatchMetricsOutputReference</a>

---

##### `s3BucketDestination`<sup>Required</sup> <a name="s3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestination"></a>

```java
public S3TablesStorageLensDataExportS3BucketDestinationOutputReference getS3BucketDestination();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference">S3TablesStorageLensDataExportS3BucketDestinationOutputReference</a>

---

##### `storageLensTableDestination`<sup>Required</sup> <a name="storageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestination"></a>

```java
public S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference getStorageLensTableDestination();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference</a>

---

##### `cloudwatchMetricsInput`<sup>Optional</sup> <a name="cloudwatchMetricsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetricsInput"></a>

```java
public IResolvable|S3TablesStorageLensDataExportCloudwatchMetrics getCloudwatchMetricsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

---

##### `s3BucketDestinationInput`<sup>Optional</sup> <a name="s3BucketDestinationInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestinationInput"></a>

```java
public IResolvable|S3TablesStorageLensDataExportS3BucketDestination getS3BucketDestinationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

---

##### `storageLensTableDestinationInput`<sup>Optional</sup> <a name="storageLensTableDestinationInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestinationInput"></a>

```java
public IResolvable|S3TablesStorageLensDataExportStorageLensTableDestination getStorageLensTableDestinationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensDataExport getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

---


### S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference <a name="S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference;

new S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetKmsKeyArn">resetKmsKeyArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetSseAlgorithm">resetSseAlgorithm</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKmsKeyArn` <a name="resetKmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetKmsKeyArn"></a>

```java
public void resetKmsKeyArn()
```

##### `resetSseAlgorithm` <a name="resetSseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetSseAlgorithm"></a>

```java
public void resetSseAlgorithm()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArnInput">kmsKeyArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithmInput">sseAlgorithmInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArn">kmsKeyArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithm">sseAlgorithm</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `kmsKeyArnInput`<sup>Optional</sup> <a name="kmsKeyArnInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArnInput"></a>

```java
public java.lang.String getKmsKeyArnInput();
```

- *Type:* java.lang.String

---

##### `sseAlgorithmInput`<sup>Optional</sup> <a name="sseAlgorithmInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithmInput"></a>

```java
public java.lang.String getSseAlgorithmInput();
```

- *Type:* java.lang.String

---

##### `kmsKeyArn`<sup>Required</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArn"></a>

```java
public java.lang.String getKmsKeyArn();
```

- *Type:* java.lang.String

---

##### `sseAlgorithm`<sup>Required</sup> <a name="sseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithm"></a>

```java
public java.lang.String getSseAlgorithm();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensDataExportS3BucketDestinationEncryption getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---


### S3TablesStorageLensDataExportS3BucketDestinationOutputReference <a name="S3TablesStorageLensDataExportS3BucketDestinationOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference;

new S3TablesStorageLensDataExportS3BucketDestinationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption">putEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetAccountId">resetAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetArn">resetArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetEncryption">resetEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetFormat">resetFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetOutputSchemaVersion">resetOutputSchemaVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetPrefix">resetPrefix</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putEncryption` <a name="putEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption"></a>

```java
public void putEncryption(S3TablesStorageLensDataExportS3BucketDestinationEncryption value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---

##### `resetAccountId` <a name="resetAccountId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetAccountId"></a>

```java
public void resetAccountId()
```

##### `resetArn` <a name="resetArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetArn"></a>

```java
public void resetArn()
```

##### `resetEncryption` <a name="resetEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetEncryption"></a>

```java
public void resetEncryption()
```

##### `resetFormat` <a name="resetFormat" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetFormat"></a>

```java
public void resetFormat()
```

##### `resetOutputSchemaVersion` <a name="resetOutputSchemaVersion" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetOutputSchemaVersion"></a>

```java
public void resetOutputSchemaVersion()
```

##### `resetPrefix` <a name="resetPrefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetPrefix"></a>

```java
public void resetPrefix()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference">S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountIdInput">accountIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arnInput">arnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryptionInput">encryptionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.formatInput">formatInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersionInput">outputSchemaVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefixInput">prefixInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountId">accountId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.format">format</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersion">outputSchemaVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefix">prefix</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryption"></a>

```java
public S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference getEncryption();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference">S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference</a>

---

##### `accountIdInput`<sup>Optional</sup> <a name="accountIdInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountIdInput"></a>

```java
public java.lang.String getAccountIdInput();
```

- *Type:* java.lang.String

---

##### `arnInput`<sup>Optional</sup> <a name="arnInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arnInput"></a>

```java
public java.lang.String getArnInput();
```

- *Type:* java.lang.String

---

##### `encryptionInput`<sup>Optional</sup> <a name="encryptionInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryptionInput"></a>

```java
public IResolvable|S3TablesStorageLensDataExportS3BucketDestinationEncryption getEncryptionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---

##### `formatInput`<sup>Optional</sup> <a name="formatInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.formatInput"></a>

```java
public java.lang.String getFormatInput();
```

- *Type:* java.lang.String

---

##### `outputSchemaVersionInput`<sup>Optional</sup> <a name="outputSchemaVersionInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersionInput"></a>

```java
public java.lang.String getOutputSchemaVersionInput();
```

- *Type:* java.lang.String

---

##### `prefixInput`<sup>Optional</sup> <a name="prefixInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefixInput"></a>

```java
public java.lang.String getPrefixInput();
```

- *Type:* java.lang.String

---

##### `accountId`<sup>Required</sup> <a name="accountId" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountId"></a>

```java
public java.lang.String getAccountId();
```

- *Type:* java.lang.String

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `format`<sup>Required</sup> <a name="format" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.format"></a>

```java
public java.lang.String getFormat();
```

- *Type:* java.lang.String

---

##### `outputSchemaVersion`<sup>Required</sup> <a name="outputSchemaVersion" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersion"></a>

```java
public java.lang.String getOutputSchemaVersion();
```

- *Type:* java.lang.String

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefix"></a>

```java
public java.lang.String getPrefix();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensDataExportS3BucketDestination getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

---


### S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference <a name="S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference;

new S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetKmsKeyArn">resetKmsKeyArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetSseAlgorithm">resetSseAlgorithm</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKmsKeyArn` <a name="resetKmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetKmsKeyArn"></a>

```java
public void resetKmsKeyArn()
```

##### `resetSseAlgorithm` <a name="resetSseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetSseAlgorithm"></a>

```java
public void resetSseAlgorithm()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArnInput">kmsKeyArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithmInput">sseAlgorithmInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArn">kmsKeyArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithm">sseAlgorithm</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `kmsKeyArnInput`<sup>Optional</sup> <a name="kmsKeyArnInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArnInput"></a>

```java
public java.lang.String getKmsKeyArnInput();
```

- *Type:* java.lang.String

---

##### `sseAlgorithmInput`<sup>Optional</sup> <a name="sseAlgorithmInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithmInput"></a>

```java
public java.lang.String getSseAlgorithmInput();
```

- *Type:* java.lang.String

---

##### `kmsKeyArn`<sup>Required</sup> <a name="kmsKeyArn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArn"></a>

```java
public java.lang.String getKmsKeyArn();
```

- *Type:* java.lang.String

---

##### `sseAlgorithm`<sup>Required</sup> <a name="sseAlgorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithm"></a>

```java
public java.lang.String getSseAlgorithm();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensDataExportStorageLensTableDestinationEncryption getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---


### S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference <a name="S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference;

new S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption">putEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetEncryption">resetEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putEncryption` <a name="putEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption"></a>

```java
public void putEncryption(S3TablesStorageLensDataExportStorageLensTableDestinationEncryption value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---

##### `resetEncryption` <a name="resetEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetEncryption"></a>

```java
public void resetEncryption()
```

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryptionInput">encryptionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryption"></a>

```java
public S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference getEncryption();
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference</a>

---

##### `encryptionInput`<sup>Optional</sup> <a name="encryptionInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryptionInput"></a>

```java
public IResolvable|S3TablesStorageLensDataExportStorageLensTableDestinationEncryption getEncryptionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensDataExportStorageLensTableDestination getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

---


### S3TablesStorageLensExcludeOutputReference <a name="S3TablesStorageLensExcludeOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensExcludeOutputReference;

new S3TablesStorageLensExcludeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetRegions">resetRegions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetTableBuckets">resetTableBuckets</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRegions` <a name="resetRegions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetRegions"></a>

```java
public void resetRegions()
```

##### `resetTableBuckets` <a name="resetTableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetTableBuckets"></a>

```java
public void resetTableBuckets()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regionsInput">regionsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBucketsInput">tableBucketsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBuckets">tableBuckets</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `regionsInput`<sup>Optional</sup> <a name="regionsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regionsInput"></a>

```java
public java.util.List<java.lang.String> getRegionsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `tableBucketsInput`<sup>Optional</sup> <a name="tableBucketsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBucketsInput"></a>

```java
public java.util.List<java.lang.String> getTableBucketsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regions"></a>

```java
public java.util.List<java.lang.String> getRegions();
```

- *Type:* java.util.List<java.lang.String>

---

##### `tableBuckets`<sup>Required</sup> <a name="tableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBuckets"></a>

```java
public java.util.List<java.lang.String> getTableBuckets();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensExclude getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

---


### S3TablesStorageLensIncludeOutputReference <a name="S3TablesStorageLensIncludeOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensIncludeOutputReference;

new S3TablesStorageLensIncludeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetRegions">resetRegions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetTableBuckets">resetTableBuckets</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRegions` <a name="resetRegions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetRegions"></a>

```java
public void resetRegions()
```

##### `resetTableBuckets` <a name="resetTableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetTableBuckets"></a>

```java
public void resetTableBuckets()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regionsInput">regionsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBucketsInput">tableBucketsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBuckets">tableBuckets</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `regionsInput`<sup>Optional</sup> <a name="regionsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regionsInput"></a>

```java
public java.util.List<java.lang.String> getRegionsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `tableBucketsInput`<sup>Optional</sup> <a name="tableBucketsInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBucketsInput"></a>

```java
public java.util.List<java.lang.String> getTableBucketsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regions"></a>

```java
public java.util.List<java.lang.String> getRegions();
```

- *Type:* java.util.List<java.lang.String>

---

##### `tableBuckets`<sup>Required</sup> <a name="tableBuckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBuckets"></a>

```java
public java.util.List<java.lang.String> getTableBuckets();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensInclude getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

---


### S3TablesStorageLensTagsList <a name="S3TablesStorageLensTagsList" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensTagsList;

new S3TablesStorageLensTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get"></a>

```java
public S3TablesStorageLensTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<S3TablesStorageLensTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>>

---


### S3TablesStorageLensTagsOutputReference <a name="S3TablesStorageLensTagsOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.s3_tables_storage_lens.S3TablesStorageLensTagsOutputReference;

new S3TablesStorageLensTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|S3TablesStorageLensTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>

---



