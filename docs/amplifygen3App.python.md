# `amplifygen3App` Submodule <a name="`amplifygen3App` Submodule" id="@cdktn/provider-awscc.amplifygen3App"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3App <a name="Amplifygen3App" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app | awscc_amplifygen3_app}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3App(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  app_name: str,
  preview_environment: Amplifygen3AppPreviewEnvironment,
  production_environment: Amplifygen3AppProductionEnvironment,
  backend: Amplifygen3AppBackend = None,
  source_config: Amplifygen3AppSourceConfig = None,
  tags: IResolvable | typing.List[Amplifygen3AppTags] = None,
  web: Amplifygen3AppWeb = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.appName">app_name</a></code> | <code>str</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.previewEnvironment">preview_environment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | Configuration of the app's preview environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.productionEnvironment">production_environment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | Configuration of the app's production environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | The app's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | The Git repository the app builds from. Specify exactly one source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]</code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | Web hosting settings for the app. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.appName"></a>

- *Type:* str

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#app_name | Amplifygen3App#app_name}

---

##### `preview_environment`<sup>Required</sup> <a name="preview_environment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.previewEnvironment"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

Configuration of the app's preview environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preview_environment | Amplifygen3App#preview_environment}

---

##### `production_environment`<sup>Required</sup> <a name="production_environment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.productionEnvironment"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

Configuration of the app's production environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_environment | Amplifygen3App#production_environment}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.backend"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

The app's backend.

An empty object adds a backend with default settings. Removing it deletes the backend and its data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `source_config`<sup>Optional</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.sourceConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

The Git repository the app builds from. Specify exactly one source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#tags | Amplifygen3App#tags}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.web"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

Web hosting settings for the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend">put_backend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment">put_preview_environment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment">put_production_environment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig">put_source_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb">put_web</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetBackend">reset_backend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetSourceConfig">reset_source_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetWeb">reset_web</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_backend` <a name="put_backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend"></a>

```python
def put_backend(
  migrations_directory: str = None
) -> None
```

###### `migrations_directory`<sup>Optional</sup> <a name="migrations_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend.parameter.migrationsDirectory"></a>

- *Type:* str

Where the migration files are, as a path from the root of the source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#migrations_directory | Amplifygen3App#migrations_directory}

---

##### `put_preview_environment` <a name="put_preview_environment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment"></a>

```python
def put_preview_environment(
  environment_role_arn: str,
  backend: Amplifygen3AppPreviewEnvironmentBackend = None,
  environment_role_permission_mode: str = None,
  environment_variables: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentEnvironmentVariables] = None,
  gradual_rollout_config: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig = None,
  network_config: Amplifygen3AppPreviewEnvironmentNetworkConfig = None,
  source_config: Amplifygen3AppPreviewEnvironmentSourceConfig = None,
  waf_log_configs: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentWafLogConfigs] = None,
  web: Amplifygen3AppPreviewEnvironmentWeb = None
) -> None
```

###### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.environmentRoleArn"></a>

- *Type:* str

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

###### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.backend"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

###### `environment_role_permission_mode`<sup>Optional</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.environmentRolePermissionMode"></a>

- *Type:* str

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

###### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.environmentVariables"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

###### `gradual_rollout_config`<sup>Optional</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.gradualRolloutConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

###### `network_config`<sup>Optional</sup> <a name="network_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.networkConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

###### `source_config`<sup>Optional</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.sourceConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

###### `waf_log_configs`<sup>Optional</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.wafLogConfigs"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

###### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.web"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

##### `put_production_environment` <a name="put_production_environment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment"></a>

```python
def put_production_environment(
  environment_role_arn: str,
  backend: Amplifygen3AppProductionEnvironmentBackend = None,
  environment_role_permission_mode: str = None,
  environment_variables: IResolvable | typing.List[Amplifygen3AppProductionEnvironmentEnvironmentVariables] = None,
  gradual_rollout_config: Amplifygen3AppProductionEnvironmentGradualRolloutConfig = None,
  network_config: Amplifygen3AppProductionEnvironmentNetworkConfig = None,
  source_config: Amplifygen3AppProductionEnvironmentSourceConfig = None,
  waf_log_configs: IResolvable | typing.List[Amplifygen3AppProductionEnvironmentWafLogConfigs] = None,
  web: Amplifygen3AppProductionEnvironmentWeb = None
) -> None
```

###### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.environmentRoleArn"></a>

- *Type:* str

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

###### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.backend"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

###### `environment_role_permission_mode`<sup>Optional</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.environmentRolePermissionMode"></a>

- *Type:* str

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

###### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.environmentVariables"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

###### `gradual_rollout_config`<sup>Optional</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.gradualRolloutConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

###### `network_config`<sup>Optional</sup> <a name="network_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.networkConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

###### `source_config`<sup>Optional</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.sourceConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

###### `waf_log_configs`<sup>Optional</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.wafLogConfigs"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

###### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.web"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

##### `put_source_config` <a name="put_source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig"></a>

```python
def put_source_config(
  git_hub_source: Amplifygen3AppSourceConfigGitHubSource = None,
  git_lab_source: Amplifygen3AppSourceConfigGitLabSource = None
) -> None
```

###### `git_hub_source`<sup>Optional</sup> <a name="git_hub_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig.parameter.gitHubSource"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

A GitHub repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_hub_source | Amplifygen3App#git_hub_source}

---

###### `git_lab_source`<sup>Optional</sup> <a name="git_lab_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig.parameter.gitLabSource"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

A GitLab repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_lab_source | Amplifygen3App#git_lab_source}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[Amplifygen3AppTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]

---

##### `put_web` <a name="put_web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb"></a>

```python
def put_web(
  build_config: Amplifygen3AppWebBuildConfig = None
) -> None
```

###### `build_config`<sup>Optional</sup> <a name="build_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb.parameter.buildConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

How the app's frontend is built.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_config | Amplifygen3App#build_config}

---

##### `reset_backend` <a name="reset_backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetBackend"></a>

```python
def reset_backend() -> None
```

##### `reset_source_config` <a name="reset_source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetSourceConfig"></a>

```python
def reset_source_config() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_web` <a name="reset_web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetWeb"></a>

```python
def reset_web() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a Amplifygen3App resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3App.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3App.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3App.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3App.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a Amplifygen3App resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the Amplifygen3App to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing Amplifygen3App that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3App to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appArn">app_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference">Amplifygen3AppBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironment">preview_environment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironment">production_environment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference">Amplifygen3AppSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList">Amplifygen3AppTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference">Amplifygen3AppWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appNameInput">app_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backendInput">backend_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironmentInput">preview_environment_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironmentInput">production_environment_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfigInput">source_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.webInput">web_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appName">app_name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `app_arn`<sup>Required</sup> <a name="app_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appArn"></a>

```python
app_arn: str
```

- *Type:* str

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backend"></a>

```python
backend: Amplifygen3AppBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference">Amplifygen3AppBackendOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `preview_environment`<sup>Required</sup> <a name="preview_environment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironment"></a>

```python
preview_environment: Amplifygen3AppPreviewEnvironmentOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `production_environment`<sup>Required</sup> <a name="production_environment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironment"></a>

```python
production_environment: Amplifygen3AppPreviewEnvironmentOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `source_config`<sup>Required</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfig"></a>

```python
source_config: Amplifygen3AppSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference">Amplifygen3AppSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tags"></a>

```python
tags: Amplifygen3AppTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList">Amplifygen3AppTagsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.web"></a>

```python
web: Amplifygen3AppWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference">Amplifygen3AppWebOutputReference</a>

---

##### `app_name_input`<sup>Optional</sup> <a name="app_name_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appNameInput"></a>

```python
app_name_input: str
```

- *Type:* str

---

##### `backend_input`<sup>Optional</sup> <a name="backend_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backendInput"></a>

```python
backend_input: IResolvable | Amplifygen3AppBackend
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---

##### `preview_environment_input`<sup>Optional</sup> <a name="preview_environment_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironmentInput"></a>

```python
preview_environment_input: IResolvable | Amplifygen3AppPreviewEnvironment
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---

##### `production_environment_input`<sup>Optional</sup> <a name="production_environment_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironmentInput"></a>

```python
production_environment_input: IResolvable | Amplifygen3AppProductionEnvironment
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

---

##### `source_config_input`<sup>Optional</sup> <a name="source_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfigInput"></a>

```python
source_config_input: IResolvable | Amplifygen3AppSourceConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[Amplifygen3AppTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]

---

##### `web_input`<sup>Optional</sup> <a name="web_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.webInput"></a>

```python
web_input: IResolvable | Amplifygen3AppWeb
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appName"></a>

```python
app_name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3AppBackend <a name="Amplifygen3AppBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppBackend(
  migrations_directory: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.property.migrationsDirectory">migrations_directory</a></code> | <code>str</code> | Where the migration files are, as a path from the root of the source. |

---

##### `migrations_directory`<sup>Optional</sup> <a name="migrations_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.property.migrationsDirectory"></a>

```python
migrations_directory: str
```

- *Type:* str

Where the migration files are, as a path from the root of the source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#migrations_directory | Amplifygen3App#migrations_directory}

---

### Amplifygen3AppConfig <a name="Amplifygen3AppConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  app_name: str,
  preview_environment: Amplifygen3AppPreviewEnvironment,
  production_environment: Amplifygen3AppProductionEnvironment,
  backend: Amplifygen3AppBackend = None,
  source_config: Amplifygen3AppSourceConfig = None,
  tags: IResolvable | typing.List[Amplifygen3AppTags] = None,
  web: Amplifygen3AppWeb = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.appName">app_name</a></code> | <code>str</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.previewEnvironment">preview_environment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | Configuration of the app's preview environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.productionEnvironment">production_environment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | Configuration of the app's production environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | The app's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | The Git repository the app builds from. Specify exactly one source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]</code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | Web hosting settings for the app. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.appName"></a>

```python
app_name: str
```

- *Type:* str

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#app_name | Amplifygen3App#app_name}

---

##### `preview_environment`<sup>Required</sup> <a name="preview_environment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.previewEnvironment"></a>

```python
preview_environment: Amplifygen3AppPreviewEnvironment
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

Configuration of the app's preview environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preview_environment | Amplifygen3App#preview_environment}

---

##### `production_environment`<sup>Required</sup> <a name="production_environment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.productionEnvironment"></a>

```python
production_environment: Amplifygen3AppProductionEnvironment
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

Configuration of the app's production environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_environment | Amplifygen3App#production_environment}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.backend"></a>

```python
backend: Amplifygen3AppBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

The app's backend.

An empty object adds a backend with default settings. Removing it deletes the backend and its data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `source_config`<sup>Optional</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.sourceConfig"></a>

```python
source_config: Amplifygen3AppSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

The Git repository the app builds from. Specify exactly one source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[Amplifygen3AppTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#tags | Amplifygen3App#tags}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.web"></a>

```python
web: Amplifygen3AppWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

Web hosting settings for the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppPreviewEnvironment <a name="Amplifygen3AppPreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironment(
  environment_role_arn: str,
  backend: Amplifygen3AppPreviewEnvironmentBackend = None,
  environment_role_permission_mode: str = None,
  environment_variables: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentEnvironmentVariables] = None,
  gradual_rollout_config: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig = None,
  network_config: Amplifygen3AppPreviewEnvironmentNetworkConfig = None,
  source_config: Amplifygen3AppPreviewEnvironmentSourceConfig = None,
  waf_log_configs: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentWafLogConfigs] = None,
  web: Amplifygen3AppPreviewEnvironmentWeb = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentVariables">environment_variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.wafLogConfigs">waf_log_configs</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRoleArn"></a>

```python
environment_role_arn: str
```

- *Type:* str

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.backend"></a>

```python
backend: Amplifygen3AppPreviewEnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `environment_role_permission_mode`<sup>Optional</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRolePermissionMode"></a>

```python
environment_role_permission_mode: str
```

- *Type:* str

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

##### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentVariables"></a>

```python
environment_variables: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

##### `gradual_rollout_config`<sup>Optional</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.gradualRolloutConfig"></a>

```python
gradual_rollout_config: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

##### `network_config`<sup>Optional</sup> <a name="network_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.networkConfig"></a>

```python
network_config: Amplifygen3AppPreviewEnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

##### `source_config`<sup>Optional</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.sourceConfig"></a>

```python
source_config: Amplifygen3AppPreviewEnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `waf_log_configs`<sup>Optional</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.wafLogConfigs"></a>

```python
waf_log_configs: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentWafLogConfigs]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.web"></a>

```python
web: Amplifygen3AppPreviewEnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppPreviewEnvironmentBackend <a name="Amplifygen3AppPreviewEnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend(
  auth: str = None,
  database: Amplifygen3AppPreviewEnvironmentBackendDatabase = None,
  database_log_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.auth">auth</a></code> | <code>str</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.databaseLogConfig">database_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.auth"></a>

```python
auth: str
```

- *Type:* str

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.database"></a>

```python
database: Amplifygen3AppPreviewEnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

##### `database_log_config`<sup>Optional</sup> <a name="database_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.databaseLogConfig"></a>

```python
database_log_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabase <a name="Amplifygen3AppPreviewEnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase(
  backup_retention_days: typing.Union[int, float] = None,
  max_backend_capacity_units: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.backupRetentionDays">backup_retention_days</a></code> | <code>typing.Union[int, float]</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.maxBackendCapacityUnits">max_backend_capacity_units</a></code> | <code>typing.Union[int, float]</code> | The maximum backend capacity units. |

---

##### `backup_retention_days`<sup>Optional</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.backupRetentionDays"></a>

```python
backup_retention_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

##### `max_backend_capacity_units`<sup>Optional</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```python
max_backend_capacity_units: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig(
  cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```python
s3_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentEnvironmentVariables <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables(
  comment: str = None,
  key: str = None,
  scope: str = None,
  type: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>str</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.key">key</a></code> | <code>str</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>str</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.type">type</a></code> | <code>str</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.value">value</a></code> | <code>str</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.comment"></a>

```python
comment: str
```

- *Type:* str

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment | Amplifygen3App#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.key"></a>

```python
key: str
```

- *Type:* str

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.scope"></a>

```python
scope: str
```

- *Type:* str

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.type"></a>

```python
type: str
```

- *Type:* str

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type | Amplifygen3App#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.value"></a>

```python
value: str
```

- *Type:* str

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppPreviewEnvironmentGradualRolloutConfig <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig(
  preset_config: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.property.presetConfig">preset_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `preset_config`<sup>Optional</sup> <a name="preset_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.property.presetConfig"></a>

```python
preset_config: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig(
  preset: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>str</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```python
preset: str
```

- *Type:* str

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

### Amplifygen3AppPreviewEnvironmentNetworkConfig <a name="Amplifygen3AppPreviewEnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig(
  build_network_connector_arn: str = None,
  compute_network_connector_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.buildNetworkConnectorArn">build_network_connector_arn</a></code> | <code>str</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.computeNetworkConnectorArn">compute_network_connector_arn</a></code> | <code>str</code> | The ARN of the network connector that runtime compute uses. |

---

##### `build_network_connector_arn`<sup>Optional</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```python
build_network_connector_arn: str
```

- *Type:* str

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

##### `compute_network_connector_arn`<sup>Optional</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```python
compute_network_connector_arn: str
```

- *Type:* str

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

### Amplifygen3AppPreviewEnvironmentSourceConfig <a name="Amplifygen3AppPreviewEnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig(
  git_source: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.property.gitSource">git_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `git_source`<sup>Optional</sup> <a name="git_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.property.gitSource"></a>

```python
git_source: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

### Amplifygen3AppPreviewEnvironmentSourceConfigGitSource <a name="Amplifygen3AppPreviewEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource(
  branch_match_patterns: typing.List[str] = None,
  deployment_trigger_events: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.branchMatchPatterns">branch_match_patterns</a></code> | <code>typing.List[str]</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deployment_trigger_events</a></code> | <code>typing.List[str]</code> | The Git events that start a deployment. |

---

##### `branch_match_patterns`<sup>Optional</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```python
branch_match_patterns: typing.List[str]
```

- *Type:* typing.List[str]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

##### `deployment_trigger_events`<sup>Optional</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```python
deployment_trigger_events: typing.List[str]
```

- *Type:* typing.List[str]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigs <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs(
  cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig = None,
  s3_config: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.s3Config"></a>

```python
s3_config: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig(
  log_group_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>str</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `log_group_arn`<sup>Optional</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```python
scope: str
```

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>str</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.scope"></a>

```python
scope: str
```

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWeb <a name="Amplifygen3AppPreviewEnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb(
  access_log_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig = None,
  environment_alias_config: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig = None,
  skew_protection_config: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.accessLogConfig">access_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.environmentAliasConfig">environment_alias_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.skewProtectionConfig">skew_protection_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `access_log_config`<sup>Optional</sup> <a name="access_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.accessLogConfig"></a>

```python
access_log_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

##### `environment_alias_config`<sup>Optional</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.environmentAliasConfig"></a>

```python
environment_alias_config: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

##### `skew_protection_config`<sup>Optional</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.skewProtectionConfig"></a>

```python
skew_protection_config: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfig <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig(
  cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.s3Config"></a>

```python
s3_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig(
  routing_mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.property.routingMode">routing_mode</a></code> | <code>str</code> | The routing mode. |

---

##### `routing_mode`<sup>Optional</sup> <a name="routing_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```python
routing_mode: str
```

- *Type:* str

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

### Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig <a name="Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig(
  cookie_max_age_seconds: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookie_max_age_seconds</a></code> | <code>typing.Union[int, float]</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>str</code> | Whether skew protection is enabled. |

---

##### `cookie_max_age_seconds`<sup>Optional</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```python
cookie_max_age_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironment <a name="Amplifygen3AppProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironment(
  environment_role_arn: str,
  backend: Amplifygen3AppProductionEnvironmentBackend = None,
  environment_role_permission_mode: str = None,
  environment_variables: IResolvable | typing.List[Amplifygen3AppProductionEnvironmentEnvironmentVariables] = None,
  gradual_rollout_config: Amplifygen3AppProductionEnvironmentGradualRolloutConfig = None,
  network_config: Amplifygen3AppProductionEnvironmentNetworkConfig = None,
  source_config: Amplifygen3AppProductionEnvironmentSourceConfig = None,
  waf_log_configs: IResolvable | typing.List[Amplifygen3AppProductionEnvironmentWafLogConfigs] = None,
  web: Amplifygen3AppProductionEnvironmentWeb = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentVariables">environment_variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.wafLogConfigs">waf_log_configs</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRoleArn"></a>

```python
environment_role_arn: str
```

- *Type:* str

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.backend"></a>

```python
backend: Amplifygen3AppProductionEnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `environment_role_permission_mode`<sup>Optional</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRolePermissionMode"></a>

```python
environment_role_permission_mode: str
```

- *Type:* str

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

##### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentVariables"></a>

```python
environment_variables: IResolvable | typing.List[Amplifygen3AppProductionEnvironmentEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

##### `gradual_rollout_config`<sup>Optional</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.gradualRolloutConfig"></a>

```python
gradual_rollout_config: Amplifygen3AppProductionEnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

##### `network_config`<sup>Optional</sup> <a name="network_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.networkConfig"></a>

```python
network_config: Amplifygen3AppProductionEnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

##### `source_config`<sup>Optional</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.sourceConfig"></a>

```python
source_config: Amplifygen3AppProductionEnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `waf_log_configs`<sup>Optional</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.wafLogConfigs"></a>

```python
waf_log_configs: IResolvable | typing.List[Amplifygen3AppProductionEnvironmentWafLogConfigs]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.web"></a>

```python
web: Amplifygen3AppProductionEnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppProductionEnvironmentBackend <a name="Amplifygen3AppProductionEnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentBackend(
  auth: str = None,
  database: Amplifygen3AppProductionEnvironmentBackendDatabase = None,
  database_log_config: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.auth">auth</a></code> | <code>str</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase">Amplifygen3AppProductionEnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.databaseLogConfig">database_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.auth"></a>

```python
auth: str
```

- *Type:* str

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.database"></a>

```python
database: Amplifygen3AppProductionEnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase">Amplifygen3AppProductionEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

##### `database_log_config`<sup>Optional</sup> <a name="database_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.databaseLogConfig"></a>

```python
database_log_config: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

### Amplifygen3AppProductionEnvironmentBackendDatabase <a name="Amplifygen3AppProductionEnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase(
  backup_retention_days: typing.Union[int, float] = None,
  max_backend_capacity_units: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.backupRetentionDays">backup_retention_days</a></code> | <code>typing.Union[int, float]</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.maxBackendCapacityUnits">max_backend_capacity_units</a></code> | <code>typing.Union[int, float]</code> | The maximum backend capacity units. |

---

##### `backup_retention_days`<sup>Optional</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.backupRetentionDays"></a>

```python
backup_retention_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

##### `max_backend_capacity_units`<sup>Optional</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```python
max_backend_capacity_units: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig(
  cloudwatch_logs_config: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```python
s3_config: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentEnvironmentVariables <a name="Amplifygen3AppProductionEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables(
  comment: str = None,
  key: str = None,
  scope: str = None,
  type: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>str</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.key">key</a></code> | <code>str</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>str</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.type">type</a></code> | <code>str</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.value">value</a></code> | <code>str</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.comment"></a>

```python
comment: str
```

- *Type:* str

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment | Amplifygen3App#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.key"></a>

```python
key: str
```

- *Type:* str

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.scope"></a>

```python
scope: str
```

- *Type:* str

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.type"></a>

```python
type: str
```

- *Type:* str

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type | Amplifygen3App#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.value"></a>

```python
value: str
```

- *Type:* str

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppProductionEnvironmentGradualRolloutConfig <a name="Amplifygen3AppProductionEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig(
  preset_config: Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.property.presetConfig">preset_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `preset_config`<sup>Optional</sup> <a name="preset_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.property.presetConfig"></a>

```python
preset_config: Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

### Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig(
  preset: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>str</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```python
preset: str
```

- *Type:* str

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

### Amplifygen3AppProductionEnvironmentNetworkConfig <a name="Amplifygen3AppProductionEnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig(
  build_network_connector_arn: str = None,
  compute_network_connector_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.buildNetworkConnectorArn">build_network_connector_arn</a></code> | <code>str</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.computeNetworkConnectorArn">compute_network_connector_arn</a></code> | <code>str</code> | The ARN of the network connector that runtime compute uses. |

---

##### `build_network_connector_arn`<sup>Optional</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```python
build_network_connector_arn: str
```

- *Type:* str

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

##### `compute_network_connector_arn`<sup>Optional</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```python
compute_network_connector_arn: str
```

- *Type:* str

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

### Amplifygen3AppProductionEnvironmentSourceConfig <a name="Amplifygen3AppProductionEnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig(
  git_source: Amplifygen3AppProductionEnvironmentSourceConfigGitSource = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.property.gitSource">git_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource">Amplifygen3AppProductionEnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `git_source`<sup>Optional</sup> <a name="git_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.property.gitSource"></a>

```python
git_source: Amplifygen3AppProductionEnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource">Amplifygen3AppProductionEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

### Amplifygen3AppProductionEnvironmentSourceConfigGitSource <a name="Amplifygen3AppProductionEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource(
  branch_match_patterns: typing.List[str] = None,
  deployment_trigger_events: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.branchMatchPatterns">branch_match_patterns</a></code> | <code>typing.List[str]</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deployment_trigger_events</a></code> | <code>typing.List[str]</code> | The Git events that start a deployment. |

---

##### `branch_match_patterns`<sup>Optional</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```python
branch_match_patterns: typing.List[str]
```

- *Type:* typing.List[str]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

##### `deployment_trigger_events`<sup>Optional</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```python
deployment_trigger_events: typing.List[str]
```

- *Type:* typing.List[str]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigs <a name="Amplifygen3AppProductionEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs(
  cloudwatch_logs_config: Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig = None,
  s3_config: Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config">Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.s3Config"></a>

```python
s3_config: Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config">Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig(
  log_group_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>str</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `log_group_arn`<sup>Optional</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```python
scope: str
```

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config <a name="Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>str</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.scope"></a>

```python
scope: str
```

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWeb <a name="Amplifygen3AppProductionEnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWeb(
  access_log_config: Amplifygen3AppProductionEnvironmentWebAccessLogConfig = None,
  environment_alias_config: Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig = None,
  skew_protection_config: Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.accessLogConfig">access_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.environmentAliasConfig">environment_alias_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.skewProtectionConfig">skew_protection_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig">Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `access_log_config`<sup>Optional</sup> <a name="access_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.accessLogConfig"></a>

```python
access_log_config: Amplifygen3AppProductionEnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

##### `environment_alias_config`<sup>Optional</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.environmentAliasConfig"></a>

```python
environment_alias_config: Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

##### `skew_protection_config`<sup>Optional</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.skewProtectionConfig"></a>

```python
skew_protection_config: Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig">Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfig <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig(
  cloudwatch_logs_config: Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.s3Config"></a>

```python
s3_config: Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig(
  routing_mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.property.routingMode">routing_mode</a></code> | <code>str</code> | The routing mode. |

---

##### `routing_mode`<sup>Optional</sup> <a name="routing_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```python
routing_mode: str
```

- *Type:* str

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

### Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig <a name="Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig(
  cookie_max_age_seconds: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookie_max_age_seconds</a></code> | <code>typing.Union[int, float]</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>str</code> | Whether skew protection is enabled. |

---

##### `cookie_max_age_seconds`<sup>Optional</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```python
cookie_max_age_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppSourceConfig <a name="Amplifygen3AppSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppSourceConfig(
  git_hub_source: Amplifygen3AppSourceConfigGitHubSource = None,
  git_lab_source: Amplifygen3AppSourceConfigGitLabSource = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitHubSource">git_hub_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | A GitHub repository source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitLabSource">git_lab_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | A GitLab repository source. |

---

##### `git_hub_source`<sup>Optional</sup> <a name="git_hub_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitHubSource"></a>

```python
git_hub_source: Amplifygen3AppSourceConfigGitHubSource
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

A GitHub repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_hub_source | Amplifygen3App#git_hub_source}

---

##### `git_lab_source`<sup>Optional</sup> <a name="git_lab_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitLabSource"></a>

```python
git_lab_source: Amplifygen3AppSourceConfigGitLabSource
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

A GitLab repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_lab_source | Amplifygen3App#git_lab_source}

---

### Amplifygen3AppSourceConfigGitHubSource <a name="Amplifygen3AppSourceConfigGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppSourceConfigGitHubSource(
  production_branch: str = None,
  repository_url: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.productionBranch">production_branch</a></code> | <code>str</code> | The branch that the production environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.repositoryUrl">repository_url</a></code> | <code>str</code> | The URL of the repository. |

---

##### `production_branch`<sup>Optional</sup> <a name="production_branch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.productionBranch"></a>

```python
production_branch: str
```

- *Type:* str

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

##### `repository_url`<sup>Optional</sup> <a name="repository_url" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.repositoryUrl"></a>

```python
repository_url: str
```

- *Type:* str

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

### Amplifygen3AppSourceConfigGitLabSource <a name="Amplifygen3AppSourceConfigGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppSourceConfigGitLabSource(
  owner: str = None,
  production_branch: str = None,
  repository_url: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.owner">owner</a></code> | <code>str</code> | The owner of the repository. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.productionBranch">production_branch</a></code> | <code>str</code> | The branch that the production environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.repositoryUrl">repository_url</a></code> | <code>str</code> | The URL of the repository. |

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.owner"></a>

```python
owner: str
```

- *Type:* str

The owner of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#owner | Amplifygen3App#owner}

---

##### `production_branch`<sup>Optional</sup> <a name="production_branch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.productionBranch"></a>

```python
production_branch: str
```

- *Type:* str

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

##### `repository_url`<sup>Optional</sup> <a name="repository_url" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.repositoryUrl"></a>

```python
repository_url: str
```

- *Type:* str

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

### Amplifygen3AppTags <a name="Amplifygen3AppTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.key">key</a></code> | <code>str</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.value">value</a></code> | <code>str</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.key"></a>

```python
key: str
```

- *Type:* str

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.value"></a>

```python
value: str
```

- *Type:* str

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppWeb <a name="Amplifygen3AppWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppWeb(
  build_config: Amplifygen3AppWebBuildConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.property.buildConfig">build_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | How the app's frontend is built. |

---

##### `build_config`<sup>Optional</sup> <a name="build_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.property.buildConfig"></a>

```python
build_config: Amplifygen3AppWebBuildConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

How the app's frontend is built.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_config | Amplifygen3App#build_config}

---

### Amplifygen3AppWebBuildConfig <a name="Amplifygen3AppWebBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppWebBuildConfig(
  build_command: str = None,
  install_command: str = None,
  output_directory: str = None,
  root_directory: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.buildCommand">build_command</a></code> | <code>str</code> | The command that builds the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.installCommand">install_command</a></code> | <code>str</code> | The command that installs dependencies. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.outputDirectory">output_directory</a></code> | <code>str</code> | The directory that the build writes its output to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.rootDirectory">root_directory</a></code> | <code>str</code> | The directory, relative to the repository root, that the build runs in. |

---

##### `build_command`<sup>Optional</sup> <a name="build_command" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.buildCommand"></a>

```python
build_command: str
```

- *Type:* str

The command that builds the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_command | Amplifygen3App#build_command}

---

##### `install_command`<sup>Optional</sup> <a name="install_command" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.installCommand"></a>

```python
install_command: str
```

- *Type:* str

The command that installs dependencies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#install_command | Amplifygen3App#install_command}

---

##### `output_directory`<sup>Optional</sup> <a name="output_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.outputDirectory"></a>

```python
output_directory: str
```

- *Type:* str

The directory that the build writes its output to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#output_directory | Amplifygen3App#output_directory}

---

##### `root_directory`<sup>Optional</sup> <a name="root_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.rootDirectory"></a>

```python
root_directory: str
```

- *Type:* str

The directory, relative to the repository root, that the build runs in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#root_directory | Amplifygen3App#root_directory}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3AppBackendOutputReference <a name="Amplifygen3AppBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppBackendOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resetMigrationsDirectory">reset_migrations_directory</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_migrations_directory` <a name="reset_migrations_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resetMigrationsDirectory"></a>

```python
def reset_migrations_directory() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectoryInput">migrations_directory_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectory">migrations_directory</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `migrations_directory_input`<sup>Optional</sup> <a name="migrations_directory_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectoryInput"></a>

```python
migrations_directory_input: str
```

- *Type:* str

---

##### `migrations_directory`<sup>Required</sup> <a name="migrations_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectory"></a>

```python
migrations_directory: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppBackend
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---


### Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays">reset_backup_retention_days</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits">reset_max_backend_capacity_units</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_backup_retention_days` <a name="reset_backup_retention_days" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays"></a>

```python
def reset_backup_retention_days() -> None
```

##### `reset_max_backend_capacity_units` <a name="reset_max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits"></a>

```python
def reset_max_backend_capacity_units() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput">backup_retention_days_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput">max_backend_capacity_units_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backup_retention_days</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">max_backend_capacity_units</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `backup_retention_days_input`<sup>Optional</sup> <a name="backup_retention_days_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput"></a>

```python
backup_retention_days_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_backend_capacity_units_input`<sup>Optional</sup> <a name="max_backend_capacity_units_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput"></a>

```python
max_backend_capacity_units_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `backup_retention_days`<sup>Required</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```python
backup_retention_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_backend_capacity_units`<sup>Required</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```python
max_backend_capacity_units: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentBackendDatabase
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---


### Amplifygen3AppPreviewEnvironmentBackendOutputReference <a name="Amplifygen3AppPreviewEnvironmentBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase">put_database</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig">put_database_log_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetAuth">reset_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabase">reset_database</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabaseLogConfig">reset_database_log_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_database` <a name="put_database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase"></a>

```python
def put_database(
  backup_retention_days: typing.Union[int, float] = None,
  max_backend_capacity_units: typing.Union[int, float] = None
) -> None
```

###### `backup_retention_days`<sup>Optional</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase.parameter.backupRetentionDays"></a>

- *Type:* typing.Union[int, float]

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

###### `max_backend_capacity_units`<sup>Optional</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase.parameter.maxBackendCapacityUnits"></a>

- *Type:* typing.Union[int, float]

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

##### `put_database_log_config` <a name="put_database_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig"></a>

```python
def put_database_log_config(
  cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config = None
) -> None
```

###### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.cloudwatchLogsConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

###### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.s3Config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

##### `reset_auth` <a name="reset_auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetAuth"></a>

```python
def reset_auth() -> None
```

##### `reset_database` <a name="reset_database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabase"></a>

```python
def reset_database() -> None
```

##### `reset_database_log_config` <a name="reset_database_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabaseLogConfig"></a>

```python
def reset_database_log_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig">database_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.authInput">auth_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseInput">database_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfigInput">database_log_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.database"></a>

```python
database: Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a>

---

##### `database_log_config`<sup>Required</sup> <a name="database_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```python
database_log_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `auth_input`<sup>Optional</sup> <a name="auth_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.authInput"></a>

```python
auth_input: str
```

- *Type:* str

---

##### `database_input`<sup>Optional</sup> <a name="database_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseInput"></a>

```python
database_input: IResolvable | Amplifygen3AppPreviewEnvironmentBackendDatabase
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---

##### `database_log_config_input`<sup>Optional</sup> <a name="database_log_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfigInput"></a>

```python
database_log_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth"></a>

```python
auth: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentBackend
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---


### Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>]

---


### Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetComment">reset_comment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetScope">reset_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetType">reset_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_comment` <a name="reset_comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetComment"></a>

```python
def reset_comment() -> None
```

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_scope` <a name="reset_scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetScope"></a>

```python
def reset_scope() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetType"></a>

```python
def reset_type() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.commentInput">comment_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scopeInput">scope_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `comment_input`<sup>Optional</sup> <a name="comment_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.commentInput"></a>

```python
comment_input: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `scope_input`<sup>Optional</sup> <a name="scope_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scopeInput"></a>

```python
scope_input: str
```

- *Type:* str

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```python
comment: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentEnvironmentVariables
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>

---


### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig">put_preset_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resetPresetConfig">reset_preset_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_preset_config` <a name="put_preset_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig"></a>

```python
def put_preset_config(
  preset: str = None
) -> None
```

###### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig.parameter.preset"></a>

- *Type:* str

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

##### `reset_preset_config` <a name="reset_preset_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resetPresetConfig"></a>

```python
def reset_preset_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig">preset_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput">preset_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset_config`<sup>Required</sup> <a name="preset_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```python
preset_config: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `preset_config_input`<sup>Optional</sup> <a name="preset_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput"></a>

```python
preset_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentGradualRolloutConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---


### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset">reset_preset</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_preset` <a name="reset_preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset"></a>

```python
def reset_preset() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput">preset_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset_input`<sup>Optional</sup> <a name="preset_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput"></a>

```python
preset_input: str
```

- *Type:* str

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```python
preset: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---


### Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn">reset_build_network_connector_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn">reset_compute_network_connector_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_build_network_connector_arn` <a name="reset_build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn"></a>

```python
def reset_build_network_connector_arn() -> None
```

##### `reset_compute_network_connector_arn` <a name="reset_compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn"></a>

```python
def reset_compute_network_connector_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput">build_network_connector_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput">compute_network_connector_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">build_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">compute_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_network_connector_arn_input`<sup>Optional</sup> <a name="build_network_connector_arn_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput"></a>

```python
build_network_connector_arn_input: str
```

- *Type:* str

---

##### `compute_network_connector_arn_input`<sup>Optional</sup> <a name="compute_network_connector_arn_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput"></a>

```python
compute_network_connector_arn_input: str
```

- *Type:* str

---

##### `build_network_connector_arn`<sup>Required</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```python
build_network_connector_arn: str
```

- *Type:* str

---

##### `compute_network_connector_arn`<sup>Required</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```python
compute_network_connector_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentNetworkConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---


### Amplifygen3AppPreviewEnvironmentOutputReference <a name="Amplifygen3AppPreviewEnvironmentOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend">put_backend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables">put_environment_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig">put_gradual_rollout_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig">put_network_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig">put_source_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs">put_waf_log_configs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb">put_web</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetBackend">reset_backend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentRolePermissionMode">reset_environment_role_permission_mode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentVariables">reset_environment_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetGradualRolloutConfig">reset_gradual_rollout_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetNetworkConfig">reset_network_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetSourceConfig">reset_source_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWafLogConfigs">reset_waf_log_configs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWeb">reset_web</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_backend` <a name="put_backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend"></a>

```python
def put_backend(
  auth: str = None,
  database: Amplifygen3AppPreviewEnvironmentBackendDatabase = None,
  database_log_config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig = None
) -> None
```

###### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend.parameter.auth"></a>

- *Type:* str

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

###### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend.parameter.database"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

###### `database_log_config`<sup>Optional</sup> <a name="database_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend.parameter.databaseLogConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

##### `put_environment_variables` <a name="put_environment_variables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables"></a>

```python
def put_environment_variables(
  value: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentEnvironmentVariables]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>]

---

##### `put_gradual_rollout_config` <a name="put_gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig"></a>

```python
def put_gradual_rollout_config(
  preset_config: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig = None
) -> None
```

###### `preset_config`<sup>Optional</sup> <a name="preset_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig.parameter.presetConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

##### `put_network_config` <a name="put_network_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig"></a>

```python
def put_network_config(
  build_network_connector_arn: str = None,
  compute_network_connector_arn: str = None
) -> None
```

###### `build_network_connector_arn`<sup>Optional</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig.parameter.buildNetworkConnectorArn"></a>

- *Type:* str

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

###### `compute_network_connector_arn`<sup>Optional</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig.parameter.computeNetworkConnectorArn"></a>

- *Type:* str

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

##### `put_source_config` <a name="put_source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig"></a>

```python
def put_source_config(
  git_source: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource = None
) -> None
```

###### `git_source`<sup>Optional</sup> <a name="git_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig.parameter.gitSource"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

##### `put_waf_log_configs` <a name="put_waf_log_configs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs"></a>

```python
def put_waf_log_configs(
  value: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentWafLogConfigs]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>]

---

##### `put_web` <a name="put_web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb"></a>

```python
def put_web(
  access_log_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig = None,
  environment_alias_config: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig = None,
  skew_protection_config: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig = None
) -> None
```

###### `access_log_config`<sup>Optional</sup> <a name="access_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb.parameter.accessLogConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

###### `environment_alias_config`<sup>Optional</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb.parameter.environmentAliasConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

###### `skew_protection_config`<sup>Optional</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb.parameter.skewProtectionConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

##### `reset_backend` <a name="reset_backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetBackend"></a>

```python
def reset_backend() -> None
```

##### `reset_environment_role_permission_mode` <a name="reset_environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentRolePermissionMode"></a>

```python
def reset_environment_role_permission_mode() -> None
```

##### `reset_environment_variables` <a name="reset_environment_variables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentVariables"></a>

```python
def reset_environment_variables() -> None
```

##### `reset_gradual_rollout_config` <a name="reset_gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetGradualRolloutConfig"></a>

```python
def reset_gradual_rollout_config() -> None
```

##### `reset_network_config` <a name="reset_network_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetNetworkConfig"></a>

```python
def reset_network_config() -> None
```

##### `reset_source_config` <a name="reset_source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetSourceConfig"></a>

```python
def reset_source_config() -> None
```

##### `reset_waf_log_configs` <a name="reset_waf_log_configs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWafLogConfigs"></a>

```python
def reset_waf_log_configs() -> None
```

##### `reset_web` <a name="reset_web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWeb"></a>

```python
def reset_web() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference">Amplifygen3AppPreviewEnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn">environment_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentName">environment_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables">environment_variables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList">Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs">waf_log_configs</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList">Amplifygen3AppPreviewEnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference">Amplifygen3AppPreviewEnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backendInput">backend_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArnInput">environment_role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionModeInput">environment_role_permission_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariablesInput">environment_variables_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfigInput">gradual_rollout_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfigInput">network_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfigInput">source_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigsInput">waf_log_configs_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.webInput">web_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backend"></a>

```python
backend: Amplifygen3AppPreviewEnvironmentBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference">Amplifygen3AppPreviewEnvironmentBackendOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `environment_arn`<sup>Required</sup> <a name="environment_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn"></a>

```python
environment_arn: str
```

- *Type:* str

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentName"></a>

```python
environment_name: str
```

- *Type:* str

---

##### `environment_variables`<sup>Required</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables"></a>

```python
environment_variables: Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList">Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a>

---

##### `gradual_rollout_config`<sup>Required</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig"></a>

```python
gradual_rollout_config: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a>

---

##### `network_config`<sup>Required</sup> <a name="network_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig"></a>

```python
network_config: Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a>

---

##### `source_config`<sup>Required</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig"></a>

```python
source_config: Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a>

---

##### `waf_log_configs`<sup>Required</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs"></a>

```python
waf_log_configs: Amplifygen3AppPreviewEnvironmentWafLogConfigsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList">Amplifygen3AppPreviewEnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.web"></a>

```python
web: Amplifygen3AppPreviewEnvironmentWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference">Amplifygen3AppPreviewEnvironmentWebOutputReference</a>

---

##### `backend_input`<sup>Optional</sup> <a name="backend_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backendInput"></a>

```python
backend_input: IResolvable | Amplifygen3AppPreviewEnvironmentBackend
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---

##### `environment_role_arn_input`<sup>Optional</sup> <a name="environment_role_arn_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArnInput"></a>

```python
environment_role_arn_input: str
```

- *Type:* str

---

##### `environment_role_permission_mode_input`<sup>Optional</sup> <a name="environment_role_permission_mode_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionModeInput"></a>

```python
environment_role_permission_mode_input: str
```

- *Type:* str

---

##### `environment_variables_input`<sup>Optional</sup> <a name="environment_variables_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariablesInput"></a>

```python
environment_variables_input: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>]

---

##### `gradual_rollout_config_input`<sup>Optional</sup> <a name="gradual_rollout_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfigInput"></a>

```python
gradual_rollout_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentGradualRolloutConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---

##### `network_config_input`<sup>Optional</sup> <a name="network_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfigInput"></a>

```python
network_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentNetworkConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---

##### `source_config_input`<sup>Optional</sup> <a name="source_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfigInput"></a>

```python
source_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentSourceConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---

##### `waf_log_configs_input`<sup>Optional</sup> <a name="waf_log_configs_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigsInput"></a>

```python
waf_log_configs_input: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentWafLogConfigs]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>]

---

##### `web_input`<sup>Optional</sup> <a name="web_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.webInput"></a>

```python
web_input: IResolvable | Amplifygen3AppPreviewEnvironmentWeb
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn"></a>

```python
environment_role_arn: str
```

- *Type:* str

---

##### `environment_role_permission_mode`<sup>Required</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode"></a>

```python
environment_role_permission_mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironment
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---


### Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference <a name="Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns">reset_branch_match_patterns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents">reset_deployment_trigger_events</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_branch_match_patterns` <a name="reset_branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns"></a>

```python
def reset_branch_match_patterns() -> None
```

##### `reset_deployment_trigger_events` <a name="reset_deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents"></a>

```python
def reset_deployment_trigger_events() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput">branch_match_patterns_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput">deployment_trigger_events_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branch_match_patterns</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deployment_trigger_events</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `branch_match_patterns_input`<sup>Optional</sup> <a name="branch_match_patterns_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput"></a>

```python
branch_match_patterns_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `deployment_trigger_events_input`<sup>Optional</sup> <a name="deployment_trigger_events_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput"></a>

```python
deployment_trigger_events_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `branch_match_patterns`<sup>Required</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```python
branch_match_patterns: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `deployment_trigger_events`<sup>Required</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```python
deployment_trigger_events: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentSourceConfigGitSource
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---


### Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource">put_git_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resetGitSource">reset_git_source</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_git_source` <a name="put_git_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource"></a>

```python
def put_git_source(
  branch_match_patterns: typing.List[str] = None,
  deployment_trigger_events: typing.List[str] = None
) -> None
```

###### `branch_match_patterns`<sup>Optional</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource.parameter.branchMatchPatterns"></a>

- *Type:* typing.List[str]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

###### `deployment_trigger_events`<sup>Optional</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource.parameter.deploymentTriggerEvents"></a>

- *Type:* typing.List[str]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

##### `reset_git_source` <a name="reset_git_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resetGitSource"></a>

```python
def reset_git_source() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource">git_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSourceInput">git_source_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_source`<sup>Required</sup> <a name="git_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource"></a>

```python
git_source: Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `git_source_input`<sup>Optional</sup> <a name="git_source_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSourceInput"></a>

```python
git_source_input: IResolvable | Amplifygen3AppPreviewEnvironmentSourceConfigGitSource
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentSourceConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn">reset_log_group_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope">reset_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_log_group_arn` <a name="reset_log_group_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn"></a>

```python
def reset_log_group_arn() -> None
```

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_scope` <a name="reset_scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope"></a>

```python
def reset_scope() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput">log_group_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput">scope_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn_input`<sup>Optional</sup> <a name="log_group_arn_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput"></a>

```python
log_group_arn_input: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope_input`<sup>Optional</sup> <a name="scope_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput"></a>

```python
scope_input: str
```

- *Type:* str

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsList <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3AppPreviewEnvironmentWafLogConfigs]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>]

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig">put_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config">put_s3_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig">reset_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetS3Config">reset_s3_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_cloudwatch_logs_config` <a name="put_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig"></a>

```python
def put_cloudwatch_logs_config(
  log_group_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
) -> None
```

###### `log_group_arn`<sup>Optional</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.logGroupArn"></a>

- *Type:* str

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

###### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.scope"></a>

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

##### `put_s3_config` <a name="put_s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config"></a>

```python
def put_s3_config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
) -> None
```

###### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config.parameter.bucketArn"></a>

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

###### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config.parameter.scope"></a>

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

##### `reset_cloudwatch_logs_config` <a name="reset_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig"></a>

```python
def reset_cloudwatch_logs_config() -> None
```

##### `reset_s3_config` <a name="reset_s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetS3Config"></a>

```python
def reset_s3_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput">cloudwatch_logs_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3ConfigInput">s3_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```python
s3_config: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `cloudwatch_logs_config_input`<sup>Optional</sup> <a name="cloudwatch_logs_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput"></a>

```python
cloudwatch_logs_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `s3_config_input`<sup>Optional</sup> <a name="s3_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3ConfigInput"></a>

```python
s3_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn">reset_bucket_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetScope">reset_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_bucket_arn` <a name="reset_bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn"></a>

```python
def reset_bucket_arn() -> None
```

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_scope` <a name="reset_scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetScope"></a>

```python
def reset_scope() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput">bucket_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput">scope_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn_input`<sup>Optional</sup> <a name="bucket_arn_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput"></a>

```python
bucket_arn_input: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope_input`<sup>Optional</sup> <a name="scope_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput"></a>

```python
scope_input: str
```

- *Type:* str

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig">put_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config">put_s3_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig">reset_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetS3Config">reset_s3_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_cloudwatch_logs_config` <a name="put_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```python
def put_cloudwatch_logs_config(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
) -> None
```

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

##### `put_s3_config` <a name="put_s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config"></a>

```python
def put_s3_config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
) -> None
```

###### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.bucketArn"></a>

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

##### `reset_cloudwatch_logs_config` <a name="reset_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```python
def reset_cloudwatch_logs_config() -> None
```

##### `reset_s3_config` <a name="reset_s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetS3Config"></a>

```python
def reset_s3_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatch_logs_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput">s3_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatch_logs_config_input`<sup>Optional</sup> <a name="cloudwatch_logs_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```python
cloudwatch_logs_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `s3_config_input`<sup>Optional</sup> <a name="s3_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput"></a>

```python
s3_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn">reset_bucket_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_bucket_arn` <a name="reset_bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```python
def reset_bucket_arn() -> None
```

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput">bucket_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn_input`<sup>Optional</sup> <a name="bucket_arn_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```python
bucket_arn_input: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---


### Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode">reset_routing_mode</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_routing_mode` <a name="reset_routing_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode"></a>

```python
def reset_routing_mode() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput">routing_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routing_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `routing_mode_input`<sup>Optional</sup> <a name="routing_mode_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput"></a>

```python
routing_mode_input: str
```

- *Type:* str

---

##### `routing_mode`<sup>Required</sup> <a name="routing_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```python
routing_mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig">put_access_log_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig">put_environment_alias_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig">put_skew_protection_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetAccessLogConfig">reset_access_log_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetEnvironmentAliasConfig">reset_environment_alias_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetSkewProtectionConfig">reset_skew_protection_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_access_log_config` <a name="put_access_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig"></a>

```python
def put_access_log_config(
  cloudwatch_logs_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config = None
) -> None
```

###### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig.parameter.cloudwatchLogsConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

###### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig.parameter.s3Config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

##### `put_environment_alias_config` <a name="put_environment_alias_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig"></a>

```python
def put_environment_alias_config(
  routing_mode: str = None
) -> None
```

###### `routing_mode`<sup>Optional</sup> <a name="routing_mode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig.parameter.routingMode"></a>

- *Type:* str

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

##### `put_skew_protection_config` <a name="put_skew_protection_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig"></a>

```python
def put_skew_protection_config(
  cookie_max_age_seconds: typing.Union[int, float] = None,
  status: str = None
) -> None
```

###### `cookie_max_age_seconds`<sup>Optional</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig.parameter.cookieMaxAgeSeconds"></a>

- *Type:* typing.Union[int, float]

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig.parameter.status"></a>

- *Type:* str

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

##### `reset_access_log_config` <a name="reset_access_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetAccessLogConfig"></a>

```python
def reset_access_log_config() -> None
```

##### `reset_environment_alias_config` <a name="reset_environment_alias_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetEnvironmentAliasConfig"></a>

```python
def reset_environment_alias_config() -> None
```

##### `reset_skew_protection_config` <a name="reset_skew_protection_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetSkewProtectionConfig"></a>

```python
def reset_skew_protection_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig">access_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig">environment_alias_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig">skew_protection_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfigInput">access_log_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfigInput">environment_alias_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfigInput">skew_protection_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_log_config`<sup>Required</sup> <a name="access_log_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig"></a>

```python
access_log_config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environment_alias_config`<sup>Required</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```python
environment_alias_config: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skew_protection_config`<sup>Required</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```python
skew_protection_config: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `access_log_config_input`<sup>Optional</sup> <a name="access_log_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfigInput"></a>

```python
access_log_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---

##### `environment_alias_config_input`<sup>Optional</sup> <a name="environment_alias_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfigInput"></a>

```python
environment_alias_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---

##### `skew_protection_config_input`<sup>Optional</sup> <a name="skew_protection_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfigInput"></a>

```python
skew_protection_config_input: IResolvable | Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWeb
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---


### Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds">reset_cookie_max_age_seconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_cookie_max_age_seconds` <a name="reset_cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds"></a>

```python
def reset_cookie_max_age_seconds() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput">cookie_max_age_seconds_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookie_max_age_seconds</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cookie_max_age_seconds_input`<sup>Optional</sup> <a name="cookie_max_age_seconds_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput"></a>

```python
cookie_max_age_seconds_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `cookie_max_age_seconds`<sup>Required</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```python
cookie_max_age_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---


### Amplifygen3AppSourceConfigGitHubSourceOutputReference <a name="Amplifygen3AppSourceConfigGitHubSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetProductionBranch">reset_production_branch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetRepositoryUrl">reset_repository_url</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_production_branch` <a name="reset_production_branch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetProductionBranch"></a>

```python
def reset_production_branch() -> None
```

##### `reset_repository_url` <a name="reset_repository_url" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetRepositoryUrl"></a>

```python
def reset_repository_url() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranchInput">production_branch_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrlInput">repository_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch">production_branch</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl">repository_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `production_branch_input`<sup>Optional</sup> <a name="production_branch_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranchInput"></a>

```python
production_branch_input: str
```

- *Type:* str

---

##### `repository_url_input`<sup>Optional</sup> <a name="repository_url_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrlInput"></a>

```python
repository_url_input: str
```

- *Type:* str

---

##### `production_branch`<sup>Required</sup> <a name="production_branch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch"></a>

```python
production_branch: str
```

- *Type:* str

---

##### `repository_url`<sup>Required</sup> <a name="repository_url" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl"></a>

```python
repository_url: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppSourceConfigGitHubSource
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---


### Amplifygen3AppSourceConfigGitLabSourceOutputReference <a name="Amplifygen3AppSourceConfigGitLabSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetOwner">reset_owner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetProductionBranch">reset_production_branch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetRepositoryUrl">reset_repository_url</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_owner` <a name="reset_owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetOwner"></a>

```python
def reset_owner() -> None
```

##### `reset_production_branch` <a name="reset_production_branch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetProductionBranch"></a>

```python
def reset_production_branch() -> None
```

##### `reset_repository_url` <a name="reset_repository_url" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetRepositoryUrl"></a>

```python
def reset_repository_url() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.ownerInput">owner_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranchInput">production_branch_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrlInput">repository_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner">owner</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch">production_branch</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl">repository_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `owner_input`<sup>Optional</sup> <a name="owner_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.ownerInput"></a>

```python
owner_input: str
```

- *Type:* str

---

##### `production_branch_input`<sup>Optional</sup> <a name="production_branch_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranchInput"></a>

```python
production_branch_input: str
```

- *Type:* str

---

##### `repository_url_input`<sup>Optional</sup> <a name="repository_url_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrlInput"></a>

```python
repository_url_input: str
```

- *Type:* str

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner"></a>

```python
owner: str
```

- *Type:* str

---

##### `production_branch`<sup>Required</sup> <a name="production_branch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch"></a>

```python
production_branch: str
```

- *Type:* str

---

##### `repository_url`<sup>Required</sup> <a name="repository_url" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl"></a>

```python
repository_url: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppSourceConfigGitLabSource
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---


### Amplifygen3AppSourceConfigOutputReference <a name="Amplifygen3AppSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppSourceConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource">put_git_hub_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource">put_git_lab_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitHubSource">reset_git_hub_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitLabSource">reset_git_lab_source</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_git_hub_source` <a name="put_git_hub_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource"></a>

```python
def put_git_hub_source(
  production_branch: str = None,
  repository_url: str = None
) -> None
```

###### `production_branch`<sup>Optional</sup> <a name="production_branch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource.parameter.productionBranch"></a>

- *Type:* str

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

###### `repository_url`<sup>Optional</sup> <a name="repository_url" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource.parameter.repositoryUrl"></a>

- *Type:* str

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

##### `put_git_lab_source` <a name="put_git_lab_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource"></a>

```python
def put_git_lab_source(
  owner: str = None,
  production_branch: str = None,
  repository_url: str = None
) -> None
```

###### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource.parameter.owner"></a>

- *Type:* str

The owner of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#owner | Amplifygen3App#owner}

---

###### `production_branch`<sup>Optional</sup> <a name="production_branch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource.parameter.productionBranch"></a>

- *Type:* str

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

###### `repository_url`<sup>Optional</sup> <a name="repository_url" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource.parameter.repositoryUrl"></a>

- *Type:* str

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

##### `reset_git_hub_source` <a name="reset_git_hub_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitHubSource"></a>

```python
def reset_git_hub_source() -> None
```

##### `reset_git_lab_source` <a name="reset_git_lab_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitLabSource"></a>

```python
def reset_git_lab_source() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSource">git_hub_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference">Amplifygen3AppSourceConfigGitHubSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSource">git_lab_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference">Amplifygen3AppSourceConfigGitLabSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSourceInput">git_hub_source_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSourceInput">git_lab_source_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_hub_source`<sup>Required</sup> <a name="git_hub_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSource"></a>

```python
git_hub_source: Amplifygen3AppSourceConfigGitHubSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference">Amplifygen3AppSourceConfigGitHubSourceOutputReference</a>

---

##### `git_lab_source`<sup>Required</sup> <a name="git_lab_source" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSource"></a>

```python
git_lab_source: Amplifygen3AppSourceConfigGitLabSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference">Amplifygen3AppSourceConfigGitLabSourceOutputReference</a>

---

##### `git_hub_source_input`<sup>Optional</sup> <a name="git_hub_source_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSourceInput"></a>

```python
git_hub_source_input: IResolvable | Amplifygen3AppSourceConfigGitHubSource
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---

##### `git_lab_source_input`<sup>Optional</sup> <a name="git_lab_source_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSourceInput"></a>

```python
git_lab_source_input: IResolvable | Amplifygen3AppSourceConfigGitLabSource
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppSourceConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---


### Amplifygen3AppTagsList <a name="Amplifygen3AppTagsList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3AppTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3AppTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>]

---


### Amplifygen3AppTagsOutputReference <a name="Amplifygen3AppTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>

---


### Amplifygen3AppWebBuildConfigOutputReference <a name="Amplifygen3AppWebBuildConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetBuildCommand">reset_build_command</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetInstallCommand">reset_install_command</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetOutputDirectory">reset_output_directory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetRootDirectory">reset_root_directory</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_build_command` <a name="reset_build_command" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetBuildCommand"></a>

```python
def reset_build_command() -> None
```

##### `reset_install_command` <a name="reset_install_command" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetInstallCommand"></a>

```python
def reset_install_command() -> None
```

##### `reset_output_directory` <a name="reset_output_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetOutputDirectory"></a>

```python
def reset_output_directory() -> None
```

##### `reset_root_directory` <a name="reset_root_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetRootDirectory"></a>

```python
def reset_root_directory() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommandInput">build_command_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommandInput">install_command_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectoryInput">output_directory_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectoryInput">root_directory_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommand">build_command</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommand">install_command</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectory">output_directory</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectory">root_directory</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_command_input`<sup>Optional</sup> <a name="build_command_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommandInput"></a>

```python
build_command_input: str
```

- *Type:* str

---

##### `install_command_input`<sup>Optional</sup> <a name="install_command_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommandInput"></a>

```python
install_command_input: str
```

- *Type:* str

---

##### `output_directory_input`<sup>Optional</sup> <a name="output_directory_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectoryInput"></a>

```python
output_directory_input: str
```

- *Type:* str

---

##### `root_directory_input`<sup>Optional</sup> <a name="root_directory_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectoryInput"></a>

```python
root_directory_input: str
```

- *Type:* str

---

##### `build_command`<sup>Required</sup> <a name="build_command" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommand"></a>

```python
build_command: str
```

- *Type:* str

---

##### `install_command`<sup>Required</sup> <a name="install_command" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommand"></a>

```python
install_command: str
```

- *Type:* str

---

##### `output_directory`<sup>Required</sup> <a name="output_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectory"></a>

```python
output_directory: str
```

- *Type:* str

---

##### `root_directory`<sup>Required</sup> <a name="root_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectory"></a>

```python
root_directory: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppWebBuildConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---


### Amplifygen3AppWebOutputReference <a name="Amplifygen3AppWebOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_app

amplifygen3App.Amplifygen3AppWebOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig">put_build_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resetBuildConfig">reset_build_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_build_config` <a name="put_build_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig"></a>

```python
def put_build_config(
  build_command: str = None,
  install_command: str = None,
  output_directory: str = None,
  root_directory: str = None
) -> None
```

###### `build_command`<sup>Optional</sup> <a name="build_command" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig.parameter.buildCommand"></a>

- *Type:* str

The command that builds the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_command | Amplifygen3App#build_command}

---

###### `install_command`<sup>Optional</sup> <a name="install_command" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig.parameter.installCommand"></a>

- *Type:* str

The command that installs dependencies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#install_command | Amplifygen3App#install_command}

---

###### `output_directory`<sup>Optional</sup> <a name="output_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig.parameter.outputDirectory"></a>

- *Type:* str

The directory that the build writes its output to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#output_directory | Amplifygen3App#output_directory}

---

###### `root_directory`<sup>Optional</sup> <a name="root_directory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig.parameter.rootDirectory"></a>

- *Type:* str

The directory, relative to the repository root, that the build runs in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#root_directory | Amplifygen3App#root_directory}

---

##### `reset_build_config` <a name="reset_build_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resetBuildConfig"></a>

```python
def reset_build_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfig">build_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference">Amplifygen3AppWebBuildConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfigInput">build_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_config`<sup>Required</sup> <a name="build_config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfig"></a>

```python
build_config: Amplifygen3AppWebBuildConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference">Amplifygen3AppWebBuildConfigOutputReference</a>

---

##### `build_config_input`<sup>Optional</sup> <a name="build_config_input" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfigInput"></a>

```python
build_config_input: IResolvable | Amplifygen3AppWebBuildConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3AppWeb
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---



