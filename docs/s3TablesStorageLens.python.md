# `s3TablesStorageLens` Submodule <a name="`s3TablesStorageLens` Submodule" id="@cdktn/provider-awscc.s3TablesStorageLens"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### S3TablesStorageLens <a name="S3TablesStorageLens" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens awscc_s3tables_storage_lens}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLens(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  advanced_metrics_categories: typing.List[str],
  is_enabled: bool | IResolvable,
  storage_lens_configuration_id: str,
  aws_org: S3TablesStorageLensAwsOrg = None,
  data_export: S3TablesStorageLensDataExport = None,
  exclude: S3TablesStorageLensExclude = None,
  include: S3TablesStorageLensInclude = None,
  tags: IResolvable | typing.List[S3TablesStorageLensTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.advancedMetricsCategories">advanced_metrics_categories</a></code> | <code>typing.List[str]</code> | The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Indicates whether the Storage Lens configuration is enabled. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.storageLensConfigurationId">storage_lens_configuration_id</a></code> | <code>str</code> | The customer-provided identifier of the Storage Lens configuration. Unique within the account and region. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.awsOrg">aws_org</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | Specifies the AWS Organization for an organization-level Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.dataExport">data_export</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | Specifies where Storage Lens metrics are exported. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]</code> | User tags (key-value pairs) to associate with the Storage Lens configuration. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `advanced_metrics_categories`<sup>Required</sup> <a name="advanced_metrics_categories" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.advancedMetricsCategories"></a>

- *Type:* typing.List[str]

The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#advanced_metrics_categories S3TablesStorageLens#advanced_metrics_categories}

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Indicates whether the Storage Lens configuration is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

##### `storage_lens_configuration_id`<sup>Required</sup> <a name="storage_lens_configuration_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.storageLensConfigurationId"></a>

- *Type:* str

The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_configuration_id S3TablesStorageLens#storage_lens_configuration_id}

---

##### `aws_org`<sup>Optional</sup> <a name="aws_org" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.awsOrg"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

Specifies the AWS Organization for an organization-level Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#aws_org S3TablesStorageLens#aws_org}

---

##### `data_export`<sup>Optional</sup> <a name="data_export" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.Initializer.parameter.dataExport"></a>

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

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]

User tags (key-value pairs) to associate with the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#tags S3TablesStorageLens#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg">put_aws_org</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport">put_data_export</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude">put_exclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude">put_include</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetAwsOrg">reset_aws_org</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetDataExport">reset_data_export</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetExclude">reset_exclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetInclude">reset_include</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_aws_org` <a name="put_aws_org" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg"></a>

```python
def put_aws_org(
  arn: str = None
) -> None
```

###### `arn`<sup>Optional</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putAwsOrg.parameter.arn"></a>

- *Type:* str

The ARN of the AWS Organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}

---

##### `put_data_export` <a name="put_data_export" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport"></a>

```python
def put_data_export(
  cloudwatch_metrics: S3TablesStorageLensDataExportCloudwatchMetrics = None,
  s3_bucket_destination: S3TablesStorageLensDataExportS3BucketDestination = None,
  storage_lens_table_destination: S3TablesStorageLensDataExportStorageLensTableDestination = None
) -> None
```

###### `cloudwatch_metrics`<sup>Optional</sup> <a name="cloudwatch_metrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport.parameter.cloudwatchMetrics"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

Specifies whether Storage Lens metrics are published to CloudWatch.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#cloudwatch_metrics S3TablesStorageLens#cloudwatch_metrics}

---

###### `s3_bucket_destination`<sup>Optional</sup> <a name="s3_bucket_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport.parameter.s3BucketDestination"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

Specifies the general purpose S3 bucket destination for the Storage Lens metrics export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#s3_bucket_destination S3TablesStorageLens#s3_bucket_destination}

---

###### `storage_lens_table_destination`<sup>Optional</sup> <a name="storage_lens_table_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putDataExport.parameter.storageLensTableDestination"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

Specifies whether Storage Lens metrics are exported to S3 Tables in the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_table_destination S3TablesStorageLens#storage_lens_table_destination}

---

##### `put_exclude` <a name="put_exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude"></a>

```python
def put_exclude(
  regions: typing.List[str] = None,
  table_buckets: typing.List[str] = None
) -> None
```

###### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude.parameter.regions"></a>

- *Type:* typing.List[str]

The list of AWS Regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}

---

###### `table_buckets`<sup>Optional</sup> <a name="table_buckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putExclude.parameter.tableBuckets"></a>

- *Type:* typing.List[str]

The list of table bucket ARNs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}

---

##### `put_include` <a name="put_include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude"></a>

```python
def put_include(
  regions: typing.List[str] = None,
  table_buckets: typing.List[str] = None
) -> None
```

###### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude.parameter.regions"></a>

- *Type:* typing.List[str]

The list of AWS Regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}

---

###### `table_buckets`<sup>Optional</sup> <a name="table_buckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putInclude.parameter.tableBuckets"></a>

- *Type:* typing.List[str]

The list of table bucket ARNs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[S3TablesStorageLensTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]

---

##### `reset_aws_org` <a name="reset_aws_org" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetAwsOrg"></a>

```python
def reset_aws_org() -> None
```

##### `reset_data_export` <a name="reset_data_export" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetDataExport"></a>

```python
def reset_data_export() -> None
```

##### `reset_exclude` <a name="reset_exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetExclude"></a>

```python
def reset_exclude() -> None
```

##### `reset_include` <a name="reset_include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetInclude"></a>

```python
def reset_include() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a S3TablesStorageLens resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isConstruct"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLens.is_construct(
  x: typing.Any
)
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

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLens.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLens.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLens.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a S3TablesStorageLens resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the S3TablesStorageLens to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing S3TablesStorageLens that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the S3TablesStorageLens to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrg">aws_org</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference">S3TablesStorageLensAwsOrgOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExport">data_export</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference">S3TablesStorageLensDataExportOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference">S3TablesStorageLensExcludeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference">S3TablesStorageLensIncludeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensArn">storage_lens_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList">S3TablesStorageLensTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategoriesInput">advanced_metrics_categories_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrgInput">aws_org_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExportInput">data_export_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.excludeInput">exclude_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.includeInput">include_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationIdInput">storage_lens_configuration_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategories">advanced_metrics_categories</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationId">storage_lens_configuration_id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `aws_org`<sup>Required</sup> <a name="aws_org" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrg"></a>

```python
aws_org: S3TablesStorageLensAwsOrgOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference">S3TablesStorageLensAwsOrgOutputReference</a>

---

##### `data_export`<sup>Required</sup> <a name="data_export" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExport"></a>

```python
data_export: S3TablesStorageLensDataExportOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference">S3TablesStorageLensDataExportOutputReference</a>

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.exclude"></a>

```python
exclude: S3TablesStorageLensExcludeOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference">S3TablesStorageLensExcludeOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.include"></a>

```python
include: S3TablesStorageLensIncludeOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference">S3TablesStorageLensIncludeOutputReference</a>

---

##### `storage_lens_arn`<sup>Required</sup> <a name="storage_lens_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensArn"></a>

```python
storage_lens_arn: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tags"></a>

```python
tags: S3TablesStorageLensTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList">S3TablesStorageLensTagsList</a>

---

##### `advanced_metrics_categories_input`<sup>Optional</sup> <a name="advanced_metrics_categories_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategoriesInput"></a>

```python
advanced_metrics_categories_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `aws_org_input`<sup>Optional</sup> <a name="aws_org_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.awsOrgInput"></a>

```python
aws_org_input: IResolvable | S3TablesStorageLensAwsOrg
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

---

##### `data_export_input`<sup>Optional</sup> <a name="data_export_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.dataExportInput"></a>

```python
data_export_input: IResolvable | S3TablesStorageLensDataExport
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

---

##### `exclude_input`<sup>Optional</sup> <a name="exclude_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.excludeInput"></a>

```python
exclude_input: IResolvable | S3TablesStorageLensExclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

---

##### `include_input`<sup>Optional</sup> <a name="include_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.includeInput"></a>

```python
include_input: IResolvable | S3TablesStorageLensInclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `storage_lens_configuration_id_input`<sup>Optional</sup> <a name="storage_lens_configuration_id_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationIdInput"></a>

```python
storage_lens_configuration_id_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[S3TablesStorageLensTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]

---

##### `advanced_metrics_categories`<sup>Required</sup> <a name="advanced_metrics_categories" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.advancedMetricsCategories"></a>

```python
advanced_metrics_categories: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `storage_lens_configuration_id`<sup>Required</sup> <a name="storage_lens_configuration_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.storageLensConfigurationId"></a>

```python
storage_lens_configuration_id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLens.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### S3TablesStorageLensAwsOrg <a name="S3TablesStorageLensAwsOrg" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensAwsOrg(
  arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.property.arn">arn</a></code> | <code>str</code> | The ARN of the AWS Organization. |

---

##### `arn`<sup>Optional</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg.property.arn"></a>

```python
arn: str
```

- *Type:* str

The ARN of the AWS Organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}

---

### S3TablesStorageLensConfig <a name="S3TablesStorageLensConfig" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  advanced_metrics_categories: typing.List[str],
  is_enabled: bool | IResolvable,
  storage_lens_configuration_id: str,
  aws_org: S3TablesStorageLensAwsOrg = None,
  data_export: S3TablesStorageLensDataExport = None,
  exclude: S3TablesStorageLensExclude = None,
  include: S3TablesStorageLensInclude = None,
  tags: IResolvable | typing.List[S3TablesStorageLensTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.advancedMetricsCategories">advanced_metrics_categories</a></code> | <code>typing.List[str]</code> | The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Indicates whether the Storage Lens configuration is enabled. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.storageLensConfigurationId">storage_lens_configuration_id</a></code> | <code>str</code> | The customer-provided identifier of the Storage Lens configuration. Unique within the account and region. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.awsOrg">aws_org</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | Specifies the AWS Organization for an organization-level Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dataExport">data_export</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | Specifies where Storage Lens metrics are exported. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.include">include</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | Specifies a set of table buckets and regions that scope the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]</code> | User tags (key-value pairs) to associate with the Storage Lens configuration. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `advanced_metrics_categories`<sup>Required</sup> <a name="advanced_metrics_categories" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.advancedMetricsCategories"></a>

```python
advanced_metrics_categories: typing.List[str]
```

- *Type:* typing.List[str]

The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#advanced_metrics_categories S3TablesStorageLens#advanced_metrics_categories}

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Indicates whether the Storage Lens configuration is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

##### `storage_lens_configuration_id`<sup>Required</sup> <a name="storage_lens_configuration_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.storageLensConfigurationId"></a>

```python
storage_lens_configuration_id: str
```

- *Type:* str

The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_configuration_id S3TablesStorageLens#storage_lens_configuration_id}

---

##### `aws_org`<sup>Optional</sup> <a name="aws_org" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.awsOrg"></a>

```python
aws_org: S3TablesStorageLensAwsOrg
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

Specifies the AWS Organization for an organization-level Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#aws_org S3TablesStorageLens#aws_org}

---

##### `data_export`<sup>Optional</sup> <a name="data_export" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.dataExport"></a>

```python
data_export: S3TablesStorageLensDataExport
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

Specifies where Storage Lens metrics are exported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#data_export S3TablesStorageLens#data_export}

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.exclude"></a>

```python
exclude: S3TablesStorageLensExclude
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

Specifies a set of table buckets and regions that scope the Storage Lens configuration.

Include and Exclude cannot both be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#exclude S3TablesStorageLens#exclude}

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.include"></a>

```python
include: S3TablesStorageLensInclude
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

Specifies a set of table buckets and regions that scope the Storage Lens configuration.

Include and Exclude cannot both be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#include S3TablesStorageLens#include}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[S3TablesStorageLensTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]

User tags (key-value pairs) to associate with the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#tags S3TablesStorageLens#tags}

---

### S3TablesStorageLensDataExport <a name="S3TablesStorageLensDataExport" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExport(
  cloudwatch_metrics: S3TablesStorageLensDataExportCloudwatchMetrics = None,
  s3_bucket_destination: S3TablesStorageLensDataExportS3BucketDestination = None,
  storage_lens_table_destination: S3TablesStorageLensDataExportStorageLensTableDestination = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.cloudwatchMetrics">cloudwatch_metrics</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | Specifies whether Storage Lens metrics are published to CloudWatch. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.s3BucketDestination">s3_bucket_destination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | Specifies the general purpose S3 bucket destination for the Storage Lens metrics export. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.storageLensTableDestination">storage_lens_table_destination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | Specifies whether Storage Lens metrics are exported to S3 Tables in the account. |

---

##### `cloudwatch_metrics`<sup>Optional</sup> <a name="cloudwatch_metrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.cloudwatchMetrics"></a>

```python
cloudwatch_metrics: S3TablesStorageLensDataExportCloudwatchMetrics
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

Specifies whether Storage Lens metrics are published to CloudWatch.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#cloudwatch_metrics S3TablesStorageLens#cloudwatch_metrics}

---

##### `s3_bucket_destination`<sup>Optional</sup> <a name="s3_bucket_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.s3BucketDestination"></a>

```python
s3_bucket_destination: S3TablesStorageLensDataExportS3BucketDestination
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

Specifies the general purpose S3 bucket destination for the Storage Lens metrics export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#s3_bucket_destination S3TablesStorageLens#s3_bucket_destination}

---

##### `storage_lens_table_destination`<sup>Optional</sup> <a name="storage_lens_table_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport.property.storageLensTableDestination"></a>

```python
storage_lens_table_destination: S3TablesStorageLensDataExportStorageLensTableDestination
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

Specifies whether Storage Lens metrics are exported to S3 Tables in the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_table_destination S3TablesStorageLens#storage_lens_table_destination}

---

### S3TablesStorageLensDataExportCloudwatchMetrics <a name="S3TablesStorageLensDataExportCloudwatchMetrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics(
  is_enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Indicates whether CloudWatch publishing is enabled. |

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Indicates whether CloudWatch publishing is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

### S3TablesStorageLensDataExportS3BucketDestination <a name="S3TablesStorageLensDataExportS3BucketDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination(
  account_id: str = None,
  arn: str = None,
  encryption: S3TablesStorageLensDataExportS3BucketDestinationEncryption = None,
  format: str = None,
  output_schema_version: str = None,
  prefix: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.accountId">account_id</a></code> | <code>str</code> | The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.arn">arn</a></code> | <code>str</code> | The ARN of the destination bucket. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | Specifies encryption settings for an export destination. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.format">format</a></code> | <code>str</code> | The export format. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.outputSchemaVersion">output_schema_version</a></code> | <code>str</code> | The schema version of the export file. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.prefix">prefix</a></code> | <code>str</code> | The prefix under which the export is written. |

---

##### `account_id`<sup>Optional</sup> <a name="account_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.accountId"></a>

```python
account_id: str
```

- *Type:* str

The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#account_id S3TablesStorageLens#account_id}

---

##### `arn`<sup>Optional</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.arn"></a>

```python
arn: str
```

- *Type:* str

The ARN of the destination bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.encryption"></a>

```python
encryption: S3TablesStorageLensDataExportS3BucketDestinationEncryption
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

Specifies encryption settings for an export destination.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}

---

##### `format`<sup>Optional</sup> <a name="format" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.format"></a>

```python
format: str
```

- *Type:* str

The export format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#format S3TablesStorageLens#format}

---

##### `output_schema_version`<sup>Optional</sup> <a name="output_schema_version" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.outputSchemaVersion"></a>

```python
output_schema_version: str
```

- *Type:* str

The schema version of the export file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#output_schema_version S3TablesStorageLens#output_schema_version}

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination.property.prefix"></a>

```python
prefix: str
```

- *Type:* str

The prefix under which the export is written.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#prefix S3TablesStorageLens#prefix}

---

### S3TablesStorageLensDataExportS3BucketDestinationEncryption <a name="S3TablesStorageLensDataExportS3BucketDestinationEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption(
  kms_key_arn: str = None,
  sse_algorithm: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | ARN of the KMS key to use for encryption. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.sseAlgorithm">sse_algorithm</a></code> | <code>str</code> | Server-side encryption algorithm. |

---

##### `kms_key_arn`<sup>Optional</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.kmsKeyArn"></a>

```python
kms_key_arn: str
```

- *Type:* str

ARN of the KMS key to use for encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}

---

##### `sse_algorithm`<sup>Optional</sup> <a name="sse_algorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption.property.sseAlgorithm"></a>

```python
sse_algorithm: str
```

- *Type:* str

Server-side encryption algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}

---

### S3TablesStorageLensDataExportStorageLensTableDestination <a name="S3TablesStorageLensDataExportStorageLensTableDestination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination(
  encryption: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption = None,
  is_enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | Specifies encryption settings for an export destination. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Indicates whether the S3 Tables export is enabled. |

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.encryption"></a>

```python
encryption: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

Specifies encryption settings for an export destination.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Indicates whether the S3 Tables export is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

### S3TablesStorageLensDataExportStorageLensTableDestinationEncryption <a name="S3TablesStorageLensDataExportStorageLensTableDestinationEncryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption(
  kms_key_arn: str = None,
  sse_algorithm: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | ARN of the KMS key to use for encryption. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.sseAlgorithm">sse_algorithm</a></code> | <code>str</code> | Server-side encryption algorithm. |

---

##### `kms_key_arn`<sup>Optional</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.kmsKeyArn"></a>

```python
kms_key_arn: str
```

- *Type:* str

ARN of the KMS key to use for encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}

---

##### `sse_algorithm`<sup>Optional</sup> <a name="sse_algorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption.property.sseAlgorithm"></a>

```python
sse_algorithm: str
```

- *Type:* str

Server-side encryption algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}

---

### S3TablesStorageLensExclude <a name="S3TablesStorageLensExclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensExclude(
  regions: typing.List[str] = None,
  table_buckets: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.regions">regions</a></code> | <code>typing.List[str]</code> | The list of AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.tableBuckets">table_buckets</a></code> | <code>typing.List[str]</code> | The list of table bucket ARNs. |

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.regions"></a>

```python
regions: typing.List[str]
```

- *Type:* typing.List[str]

The list of AWS Regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}

---

##### `table_buckets`<sup>Optional</sup> <a name="table_buckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude.property.tableBuckets"></a>

```python
table_buckets: typing.List[str]
```

- *Type:* typing.List[str]

The list of table bucket ARNs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}

---

### S3TablesStorageLensInclude <a name="S3TablesStorageLensInclude" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensInclude(
  regions: typing.List[str] = None,
  table_buckets: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.regions">regions</a></code> | <code>typing.List[str]</code> | The list of AWS Regions. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.tableBuckets">table_buckets</a></code> | <code>typing.List[str]</code> | The list of table bucket ARNs. |

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.regions"></a>

```python
regions: typing.List[str]
```

- *Type:* typing.List[str]

The list of AWS Regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions S3TablesStorageLens#regions}

---

##### `table_buckets`<sup>Optional</sup> <a name="table_buckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude.property.tableBuckets"></a>

```python
table_buckets: typing.List[str]
```

- *Type:* typing.List[str]

The list of table bucket ARNs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets S3TablesStorageLens#table_buckets}

---

### S3TablesStorageLensTags <a name="S3TablesStorageLensTags" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.key">key</a></code> | <code>str</code> | Tag key must be between 1 to 128 characters in length. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.value">value</a></code> | <code>str</code> | Tag value must be between 0 to 256 characters in length. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.key"></a>

```python
key: str
```

- *Type:* str

Tag key must be between 1 to 128 characters in length.

Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags.property.value"></a>

```python
value: str
```

- *Type:* str

Tag value must be between 0 to 256 characters in length.

Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and

---

## Classes <a name="Classes" id="Classes"></a>

### S3TablesStorageLensAwsOrgOutputReference <a name="S3TablesStorageLensAwsOrgOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resetArn">reset_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_arn` <a name="reset_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.resetArn"></a>

```python
def reset_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arnInput">arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `arn_input`<sup>Optional</sup> <a name="arn_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arnInput"></a>

```python
arn_input: str
```

- *Type:* str

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrgOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensAwsOrg
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensAwsOrg">S3TablesStorageLensAwsOrg</a>

---


### S3TablesStorageLensDataExportCloudwatchMetricsOutputReference <a name="S3TablesStorageLensDataExportCloudwatchMetricsOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensDataExportCloudwatchMetrics
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

---


### S3TablesStorageLensDataExportOutputReference <a name="S3TablesStorageLensDataExportOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics">put_cloudwatch_metrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination">put_s3_bucket_destination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination">put_storage_lens_table_destination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetCloudwatchMetrics">reset_cloudwatch_metrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetS3BucketDestination">reset_s3_bucket_destination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetStorageLensTableDestination">reset_storage_lens_table_destination</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_cloudwatch_metrics` <a name="put_cloudwatch_metrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics"></a>

```python
def put_cloudwatch_metrics(
  is_enabled: bool | IResolvable = None
) -> None
```

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putCloudwatchMetrics.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Indicates whether CloudWatch publishing is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

##### `put_s3_bucket_destination` <a name="put_s3_bucket_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination"></a>

```python
def put_s3_bucket_destination(
  account_id: str = None,
  arn: str = None,
  encryption: S3TablesStorageLensDataExportS3BucketDestinationEncryption = None,
  format: str = None,
  output_schema_version: str = None,
  prefix: str = None
) -> None
```

###### `account_id`<sup>Optional</sup> <a name="account_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination.parameter.accountId"></a>

- *Type:* str

The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#account_id S3TablesStorageLens#account_id}

---

###### `arn`<sup>Optional</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination.parameter.arn"></a>

- *Type:* str

The ARN of the destination bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn S3TablesStorageLens#arn}

---

###### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination.parameter.encryption"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

Specifies encryption settings for an export destination.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}

---

###### `format`<sup>Optional</sup> <a name="format" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination.parameter.format"></a>

- *Type:* str

The export format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#format S3TablesStorageLens#format}

---

###### `output_schema_version`<sup>Optional</sup> <a name="output_schema_version" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination.parameter.outputSchemaVersion"></a>

- *Type:* str

The schema version of the export file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#output_schema_version S3TablesStorageLens#output_schema_version}

---

###### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putS3BucketDestination.parameter.prefix"></a>

- *Type:* str

The prefix under which the export is written.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#prefix S3TablesStorageLens#prefix}

---

##### `put_storage_lens_table_destination` <a name="put_storage_lens_table_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination"></a>

```python
def put_storage_lens_table_destination(
  encryption: S3TablesStorageLensDataExportStorageLensTableDestinationEncryption = None,
  is_enabled: bool | IResolvable = None
) -> None
```

###### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination.parameter.encryption"></a>

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

Specifies encryption settings for an export destination.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption S3TablesStorageLens#encryption}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.putStorageLensTableDestination.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Indicates whether the S3 Tables export is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled S3TablesStorageLens#is_enabled}

---

##### `reset_cloudwatch_metrics` <a name="reset_cloudwatch_metrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetCloudwatchMetrics"></a>

```python
def reset_cloudwatch_metrics() -> None
```

##### `reset_s3_bucket_destination` <a name="reset_s3_bucket_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetS3BucketDestination"></a>

```python
def reset_s3_bucket_destination() -> None
```

##### `reset_storage_lens_table_destination` <a name="reset_storage_lens_table_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.resetStorageLensTableDestination"></a>

```python
def reset_storage_lens_table_destination() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetrics">cloudwatch_metrics</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference">S3TablesStorageLensDataExportCloudwatchMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestination">s3_bucket_destination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference">S3TablesStorageLensDataExportS3BucketDestinationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestination">storage_lens_table_destination</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetricsInput">cloudwatch_metrics_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestinationInput">s3_bucket_destination_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestinationInput">storage_lens_table_destination_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_metrics`<sup>Required</sup> <a name="cloudwatch_metrics" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetrics"></a>

```python
cloudwatch_metrics: S3TablesStorageLensDataExportCloudwatchMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetricsOutputReference">S3TablesStorageLensDataExportCloudwatchMetricsOutputReference</a>

---

##### `s3_bucket_destination`<sup>Required</sup> <a name="s3_bucket_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestination"></a>

```python
s3_bucket_destination: S3TablesStorageLensDataExportS3BucketDestinationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference">S3TablesStorageLensDataExportS3BucketDestinationOutputReference</a>

---

##### `storage_lens_table_destination`<sup>Required</sup> <a name="storage_lens_table_destination" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestination"></a>

```python
storage_lens_table_destination: S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference</a>

---

##### `cloudwatch_metrics_input`<sup>Optional</sup> <a name="cloudwatch_metrics_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.cloudwatchMetricsInput"></a>

```python
cloudwatch_metrics_input: IResolvable | S3TablesStorageLensDataExportCloudwatchMetrics
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportCloudwatchMetrics">S3TablesStorageLensDataExportCloudwatchMetrics</a>

---

##### `s3_bucket_destination_input`<sup>Optional</sup> <a name="s3_bucket_destination_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.s3BucketDestinationInput"></a>

```python
s3_bucket_destination_input: IResolvable | S3TablesStorageLensDataExportS3BucketDestination
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

---

##### `storage_lens_table_destination_input`<sup>Optional</sup> <a name="storage_lens_table_destination_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.storageLensTableDestinationInput"></a>

```python
storage_lens_table_destination_input: IResolvable | S3TablesStorageLensDataExportStorageLensTableDestination
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensDataExport
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExport">S3TablesStorageLensDataExport</a>

---


### S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference <a name="S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetKmsKeyArn">reset_kms_key_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetSseAlgorithm">reset_sse_algorithm</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_kms_key_arn` <a name="reset_kms_key_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetKmsKeyArn"></a>

```python
def reset_kms_key_arn() -> None
```

##### `reset_sse_algorithm` <a name="reset_sse_algorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.resetSseAlgorithm"></a>

```python
def reset_sse_algorithm() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArnInput">kms_key_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithmInput">sse_algorithm_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithm">sse_algorithm</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `kms_key_arn_input`<sup>Optional</sup> <a name="kms_key_arn_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArnInput"></a>

```python
kms_key_arn_input: str
```

- *Type:* str

---

##### `sse_algorithm_input`<sup>Optional</sup> <a name="sse_algorithm_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithmInput"></a>

```python
sse_algorithm_input: str
```

- *Type:* str

---

##### `kms_key_arn`<sup>Required</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.kmsKeyArn"></a>

```python
kms_key_arn: str
```

- *Type:* str

---

##### `sse_algorithm`<sup>Required</sup> <a name="sse_algorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.sseAlgorithm"></a>

```python
sse_algorithm: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensDataExportS3BucketDestinationEncryption
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---


### S3TablesStorageLensDataExportS3BucketDestinationOutputReference <a name="S3TablesStorageLensDataExportS3BucketDestinationOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption">put_encryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetAccountId">reset_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetArn">reset_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetEncryption">reset_encryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetFormat">reset_format</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetOutputSchemaVersion">reset_output_schema_version</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetPrefix">reset_prefix</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_encryption` <a name="put_encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption"></a>

```python
def put_encryption(
  kms_key_arn: str = None,
  sse_algorithm: str = None
) -> None
```

###### `kms_key_arn`<sup>Optional</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption.parameter.kmsKeyArn"></a>

- *Type:* str

ARN of the KMS key to use for encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}

---

###### `sse_algorithm`<sup>Optional</sup> <a name="sse_algorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.putEncryption.parameter.sseAlgorithm"></a>

- *Type:* str

Server-side encryption algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}

---

##### `reset_account_id` <a name="reset_account_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetAccountId"></a>

```python
def reset_account_id() -> None
```

##### `reset_arn` <a name="reset_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetArn"></a>

```python
def reset_arn() -> None
```

##### `reset_encryption` <a name="reset_encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetEncryption"></a>

```python
def reset_encryption() -> None
```

##### `reset_format` <a name="reset_format" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetFormat"></a>

```python
def reset_format() -> None
```

##### `reset_output_schema_version` <a name="reset_output_schema_version" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetOutputSchemaVersion"></a>

```python
def reset_output_schema_version() -> None
```

##### `reset_prefix` <a name="reset_prefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.resetPrefix"></a>

```python
def reset_prefix() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference">S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountIdInput">account_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arnInput">arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryptionInput">encryption_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.formatInput">format_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersionInput">output_schema_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefixInput">prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountId">account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.format">format</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersion">output_schema_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefix">prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryption"></a>

```python
encryption: S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference">S3TablesStorageLensDataExportS3BucketDestinationEncryptionOutputReference</a>

---

##### `account_id_input`<sup>Optional</sup> <a name="account_id_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountIdInput"></a>

```python
account_id_input: str
```

- *Type:* str

---

##### `arn_input`<sup>Optional</sup> <a name="arn_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arnInput"></a>

```python
arn_input: str
```

- *Type:* str

---

##### `encryption_input`<sup>Optional</sup> <a name="encryption_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.encryptionInput"></a>

```python
encryption_input: IResolvable | S3TablesStorageLensDataExportS3BucketDestinationEncryption
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationEncryption">S3TablesStorageLensDataExportS3BucketDestinationEncryption</a>

---

##### `format_input`<sup>Optional</sup> <a name="format_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.formatInput"></a>

```python
format_input: str
```

- *Type:* str

---

##### `output_schema_version_input`<sup>Optional</sup> <a name="output_schema_version_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersionInput"></a>

```python
output_schema_version_input: str
```

- *Type:* str

---

##### `prefix_input`<sup>Optional</sup> <a name="prefix_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefixInput"></a>

```python
prefix_input: str
```

- *Type:* str

---

##### `account_id`<sup>Required</sup> <a name="account_id" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.accountId"></a>

```python
account_id: str
```

- *Type:* str

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `format`<sup>Required</sup> <a name="format" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.format"></a>

```python
format: str
```

- *Type:* str

---

##### `output_schema_version`<sup>Required</sup> <a name="output_schema_version" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.outputSchemaVersion"></a>

```python
output_schema_version: str
```

- *Type:* str

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.prefix"></a>

```python
prefix: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestinationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensDataExportS3BucketDestination
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportS3BucketDestination">S3TablesStorageLensDataExportS3BucketDestination</a>

---


### S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference <a name="S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetKmsKeyArn">reset_kms_key_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetSseAlgorithm">reset_sse_algorithm</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_kms_key_arn` <a name="reset_kms_key_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetKmsKeyArn"></a>

```python
def reset_kms_key_arn() -> None
```

##### `reset_sse_algorithm` <a name="reset_sse_algorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.resetSseAlgorithm"></a>

```python
def reset_sse_algorithm() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArnInput">kms_key_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithmInput">sse_algorithm_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithm">sse_algorithm</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `kms_key_arn_input`<sup>Optional</sup> <a name="kms_key_arn_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArnInput"></a>

```python
kms_key_arn_input: str
```

- *Type:* str

---

##### `sse_algorithm_input`<sup>Optional</sup> <a name="sse_algorithm_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithmInput"></a>

```python
sse_algorithm_input: str
```

- *Type:* str

---

##### `kms_key_arn`<sup>Required</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.kmsKeyArn"></a>

```python
kms_key_arn: str
```

- *Type:* str

---

##### `sse_algorithm`<sup>Required</sup> <a name="sse_algorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.sseAlgorithm"></a>

```python
sse_algorithm: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensDataExportStorageLensTableDestinationEncryption
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---


### S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference <a name="S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption">put_encryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetEncryption">reset_encryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_encryption` <a name="put_encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption"></a>

```python
def put_encryption(
  kms_key_arn: str = None,
  sse_algorithm: str = None
) -> None
```

###### `kms_key_arn`<sup>Optional</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption.parameter.kmsKeyArn"></a>

- *Type:* str

ARN of the KMS key to use for encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn S3TablesStorageLens#kms_key_arn}

---

###### `sse_algorithm`<sup>Optional</sup> <a name="sse_algorithm" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.putEncryption.parameter.sseAlgorithm"></a>

- *Type:* str

Server-side encryption algorithm.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm S3TablesStorageLens#sse_algorithm}

---

##### `reset_encryption` <a name="reset_encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetEncryption"></a>

```python
def reset_encryption() -> None
```

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryption">encryption</a></code> | <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryptionInput">encryption_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryption"></a>

```python
encryption: S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference">S3TablesStorageLensDataExportStorageLensTableDestinationEncryptionOutputReference</a>

---

##### `encryption_input`<sup>Optional</sup> <a name="encryption_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.encryptionInput"></a>

```python
encryption_input: IResolvable | S3TablesStorageLensDataExportStorageLensTableDestinationEncryption
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationEncryption">S3TablesStorageLensDataExportStorageLensTableDestinationEncryption</a>

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestinationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensDataExportStorageLensTableDestination
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensDataExportStorageLensTableDestination">S3TablesStorageLensDataExportStorageLensTableDestination</a>

---


### S3TablesStorageLensExcludeOutputReference <a name="S3TablesStorageLensExcludeOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetRegions">reset_regions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetTableBuckets">reset_table_buckets</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_regions` <a name="reset_regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetRegions"></a>

```python
def reset_regions() -> None
```

##### `reset_table_buckets` <a name="reset_table_buckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.resetTableBuckets"></a>

```python
def reset_table_buckets() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regionsInput">regions_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBucketsInput">table_buckets_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regions">regions</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBuckets">table_buckets</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `regions_input`<sup>Optional</sup> <a name="regions_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regionsInput"></a>

```python
regions_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `table_buckets_input`<sup>Optional</sup> <a name="table_buckets_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBucketsInput"></a>

```python
table_buckets_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.regions"></a>

```python
regions: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `table_buckets`<sup>Required</sup> <a name="table_buckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.tableBuckets"></a>

```python
table_buckets: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExcludeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensExclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensExclude">S3TablesStorageLensExclude</a>

---


### S3TablesStorageLensIncludeOutputReference <a name="S3TablesStorageLensIncludeOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetRegions">reset_regions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetTableBuckets">reset_table_buckets</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_regions` <a name="reset_regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetRegions"></a>

```python
def reset_regions() -> None
```

##### `reset_table_buckets` <a name="reset_table_buckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.resetTableBuckets"></a>

```python
def reset_table_buckets() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regionsInput">regions_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBucketsInput">table_buckets_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regions">regions</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBuckets">table_buckets</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `regions_input`<sup>Optional</sup> <a name="regions_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regionsInput"></a>

```python
regions_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `table_buckets_input`<sup>Optional</sup> <a name="table_buckets_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBucketsInput"></a>

```python
table_buckets_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.regions"></a>

```python
regions: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `table_buckets`<sup>Required</sup> <a name="table_buckets" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.tableBuckets"></a>

```python
table_buckets: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensIncludeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensInclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensInclude">S3TablesStorageLensInclude</a>

---


### S3TablesStorageLensTagsList <a name="S3TablesStorageLensTagsList" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> S3TablesStorageLensTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[S3TablesStorageLensTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>]

---


### S3TablesStorageLensTagsOutputReference <a name="S3TablesStorageLensTagsOutputReference" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import s3_tables_storage_lens

s3TablesStorageLens.S3TablesStorageLensTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | S3TablesStorageLensTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.s3TablesStorageLens.S3TablesStorageLensTags">S3TablesStorageLensTags</a>

---



