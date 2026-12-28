# `ecrPullThroughCacheRule` Submodule <a name="`ecrPullThroughCacheRule` Submodule" id="@cdktn/provider-awscc.ecrPullThroughCacheRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EcrPullThroughCacheRule <a name="EcrPullThroughCacheRule" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule | awscc_ecr_pull_through_cache_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_pull_through_cache_rule

ecrPullThroughCacheRule.EcrPullThroughCacheRule(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  credential_arn: str = None,
  custom_role_arn: str = None,
  ecr_repository_prefix: str = None,
  upstream_registry: str = None,
  upstream_registry_url: str = None,
  upstream_repository_prefix: str = None,
  upstream_role_arn: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.credentialArn">credential_arn</a></code> | <code>str</code> | The ARN of the Secrets Manager secret associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.customRoleArn">custom_role_arn</a></code> | <code>str</code> | The ARN of the IAM role associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.ecrRepositoryPrefix">ecr_repository_prefix</a></code> | <code>str</code> | The Amazon ECR repository prefix associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.upstreamRegistry">upstream_registry</a></code> | <code>str</code> | The name of the upstream source registry associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.upstreamRegistryUrl">upstream_registry_url</a></code> | <code>str</code> | The upstream registry URL associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.upstreamRepositoryPrefix">upstream_repository_prefix</a></code> | <code>str</code> | The upstream repository prefix associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.upstreamRoleArn">upstream_role_arn</a></code> | <code>str</code> | The ARN of the IAM role that Amazon ECR assumes through the CustomRoleArn to authenticate to the ECR Public Premium upstream registry. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `credential_arn`<sup>Optional</sup> <a name="credential_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.credentialArn"></a>

- *Type:* str

The ARN of the Secrets Manager secret associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#credential_arn | EcrPullThroughCacheRule#credential_arn}

---

##### `custom_role_arn`<sup>Optional</sup> <a name="custom_role_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.customRoleArn"></a>

- *Type:* str

The ARN of the IAM role associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#custom_role_arn | EcrPullThroughCacheRule#custom_role_arn}

---

##### `ecr_repository_prefix`<sup>Optional</sup> <a name="ecr_repository_prefix" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.ecrRepositoryPrefix"></a>

- *Type:* str

The Amazon ECR repository prefix associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#ecr_repository_prefix | EcrPullThroughCacheRule#ecr_repository_prefix}

---

##### `upstream_registry`<sup>Optional</sup> <a name="upstream_registry" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.upstreamRegistry"></a>

- *Type:* str

The name of the upstream source registry associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#upstream_registry | EcrPullThroughCacheRule#upstream_registry}

---

##### `upstream_registry_url`<sup>Optional</sup> <a name="upstream_registry_url" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.upstreamRegistryUrl"></a>

- *Type:* str

The upstream registry URL associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#upstream_registry_url | EcrPullThroughCacheRule#upstream_registry_url}

---

##### `upstream_repository_prefix`<sup>Optional</sup> <a name="upstream_repository_prefix" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.upstreamRepositoryPrefix"></a>

- *Type:* str

The upstream repository prefix associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#upstream_repository_prefix | EcrPullThroughCacheRule#upstream_repository_prefix}

---

##### `upstream_role_arn`<sup>Optional</sup> <a name="upstream_role_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.Initializer.parameter.upstreamRoleArn"></a>

- *Type:* str

The ARN of the IAM role that Amazon ECR assumes through the CustomRoleArn to authenticate to the ECR Public Premium upstream registry.

This role can be in a different account from the registry that you are configuring.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#upstream_role_arn | EcrPullThroughCacheRule#upstream_role_arn}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetCredentialArn">reset_credential_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetCustomRoleArn">reset_custom_role_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetEcrRepositoryPrefix">reset_ecr_repository_prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetUpstreamRegistry">reset_upstream_registry</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetUpstreamRegistryUrl">reset_upstream_registry_url</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetUpstreamRepositoryPrefix">reset_upstream_repository_prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetUpstreamRoleArn">reset_upstream_role_arn</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `reset_credential_arn` <a name="reset_credential_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetCredentialArn"></a>

```python
def reset_credential_arn() -> None
```

##### `reset_custom_role_arn` <a name="reset_custom_role_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetCustomRoleArn"></a>

```python
def reset_custom_role_arn() -> None
```

##### `reset_ecr_repository_prefix` <a name="reset_ecr_repository_prefix" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetEcrRepositoryPrefix"></a>

```python
def reset_ecr_repository_prefix() -> None
```

##### `reset_upstream_registry` <a name="reset_upstream_registry" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetUpstreamRegistry"></a>

```python
def reset_upstream_registry() -> None
```

##### `reset_upstream_registry_url` <a name="reset_upstream_registry_url" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetUpstreamRegistryUrl"></a>

```python
def reset_upstream_registry_url() -> None
```

##### `reset_upstream_repository_prefix` <a name="reset_upstream_repository_prefix" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetUpstreamRepositoryPrefix"></a>

```python
def reset_upstream_repository_prefix() -> None
```

##### `reset_upstream_role_arn` <a name="reset_upstream_role_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.resetUpstreamRoleArn"></a>

```python
def reset_upstream_role_arn() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a EcrPullThroughCacheRule resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isConstruct"></a>

```python
from cdktn_provider_awscc import ecr_pull_through_cache_rule

ecrPullThroughCacheRule.EcrPullThroughCacheRule.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isTerraformElement"></a>

```python
from cdktn_provider_awscc import ecr_pull_through_cache_rule

ecrPullThroughCacheRule.EcrPullThroughCacheRule.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isTerraformResource"></a>

```python
from cdktn_provider_awscc import ecr_pull_through_cache_rule

ecrPullThroughCacheRule.EcrPullThroughCacheRule.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import ecr_pull_through_cache_rule

ecrPullThroughCacheRule.EcrPullThroughCacheRule.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a EcrPullThroughCacheRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the EcrPullThroughCacheRule to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing EcrPullThroughCacheRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the EcrPullThroughCacheRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.credentialArnInput">credential_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.customRoleArnInput">custom_role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.ecrRepositoryPrefixInput">ecr_repository_prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRegistryInput">upstream_registry_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRegistryUrlInput">upstream_registry_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRepositoryPrefixInput">upstream_repository_prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRoleArnInput">upstream_role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.credentialArn">credential_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.customRoleArn">custom_role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.ecrRepositoryPrefix">ecr_repository_prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRegistry">upstream_registry</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRegistryUrl">upstream_registry_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRepositoryPrefix">upstream_repository_prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRoleArn">upstream_role_arn</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `credential_arn_input`<sup>Optional</sup> <a name="credential_arn_input" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.credentialArnInput"></a>

```python
credential_arn_input: str
```

- *Type:* str

---

##### `custom_role_arn_input`<sup>Optional</sup> <a name="custom_role_arn_input" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.customRoleArnInput"></a>

```python
custom_role_arn_input: str
```

- *Type:* str

---

##### `ecr_repository_prefix_input`<sup>Optional</sup> <a name="ecr_repository_prefix_input" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.ecrRepositoryPrefixInput"></a>

```python
ecr_repository_prefix_input: str
```

- *Type:* str

---

##### `upstream_registry_input`<sup>Optional</sup> <a name="upstream_registry_input" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRegistryInput"></a>

```python
upstream_registry_input: str
```

- *Type:* str

---

##### `upstream_registry_url_input`<sup>Optional</sup> <a name="upstream_registry_url_input" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRegistryUrlInput"></a>

```python
upstream_registry_url_input: str
```

- *Type:* str

---

##### `upstream_repository_prefix_input`<sup>Optional</sup> <a name="upstream_repository_prefix_input" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRepositoryPrefixInput"></a>

```python
upstream_repository_prefix_input: str
```

- *Type:* str

---

##### `upstream_role_arn_input`<sup>Optional</sup> <a name="upstream_role_arn_input" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRoleArnInput"></a>

```python
upstream_role_arn_input: str
```

- *Type:* str

---

##### `credential_arn`<sup>Required</sup> <a name="credential_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.credentialArn"></a>

```python
credential_arn: str
```

- *Type:* str

---

##### `custom_role_arn`<sup>Required</sup> <a name="custom_role_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.customRoleArn"></a>

```python
custom_role_arn: str
```

- *Type:* str

---

##### `ecr_repository_prefix`<sup>Required</sup> <a name="ecr_repository_prefix" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.ecrRepositoryPrefix"></a>

```python
ecr_repository_prefix: str
```

- *Type:* str

---

##### `upstream_registry`<sup>Required</sup> <a name="upstream_registry" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRegistry"></a>

```python
upstream_registry: str
```

- *Type:* str

---

##### `upstream_registry_url`<sup>Required</sup> <a name="upstream_registry_url" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRegistryUrl"></a>

```python
upstream_registry_url: str
```

- *Type:* str

---

##### `upstream_repository_prefix`<sup>Required</sup> <a name="upstream_repository_prefix" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRepositoryPrefix"></a>

```python
upstream_repository_prefix: str
```

- *Type:* str

---

##### `upstream_role_arn`<sup>Required</sup> <a name="upstream_role_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.upstreamRoleArn"></a>

```python
upstream_role_arn: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRule.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### EcrPullThroughCacheRuleConfig <a name="EcrPullThroughCacheRuleConfig" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_pull_through_cache_rule

ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  credential_arn: str = None,
  custom_role_arn: str = None,
  ecr_repository_prefix: str = None,
  upstream_registry: str = None,
  upstream_registry_url: str = None,
  upstream_repository_prefix: str = None,
  upstream_role_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.credentialArn">credential_arn</a></code> | <code>str</code> | The ARN of the Secrets Manager secret associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.customRoleArn">custom_role_arn</a></code> | <code>str</code> | The ARN of the IAM role associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.ecrRepositoryPrefix">ecr_repository_prefix</a></code> | <code>str</code> | The Amazon ECR repository prefix associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.upstreamRegistry">upstream_registry</a></code> | <code>str</code> | The name of the upstream source registry associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.upstreamRegistryUrl">upstream_registry_url</a></code> | <code>str</code> | The upstream registry URL associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.upstreamRepositoryPrefix">upstream_repository_prefix</a></code> | <code>str</code> | The upstream repository prefix associated with the pull through cache rule. |
| <code><a href="#@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.upstreamRoleArn">upstream_role_arn</a></code> | <code>str</code> | The ARN of the IAM role that Amazon ECR assumes through the CustomRoleArn to authenticate to the ECR Public Premium upstream registry. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `credential_arn`<sup>Optional</sup> <a name="credential_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.credentialArn"></a>

```python
credential_arn: str
```

- *Type:* str

The ARN of the Secrets Manager secret associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#credential_arn | EcrPullThroughCacheRule#credential_arn}

---

##### `custom_role_arn`<sup>Optional</sup> <a name="custom_role_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.customRoleArn"></a>

```python
custom_role_arn: str
```

- *Type:* str

The ARN of the IAM role associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#custom_role_arn | EcrPullThroughCacheRule#custom_role_arn}

---

##### `ecr_repository_prefix`<sup>Optional</sup> <a name="ecr_repository_prefix" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.ecrRepositoryPrefix"></a>

```python
ecr_repository_prefix: str
```

- *Type:* str

The Amazon ECR repository prefix associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#ecr_repository_prefix | EcrPullThroughCacheRule#ecr_repository_prefix}

---

##### `upstream_registry`<sup>Optional</sup> <a name="upstream_registry" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.upstreamRegistry"></a>

```python
upstream_registry: str
```

- *Type:* str

The name of the upstream source registry associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#upstream_registry | EcrPullThroughCacheRule#upstream_registry}

---

##### `upstream_registry_url`<sup>Optional</sup> <a name="upstream_registry_url" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.upstreamRegistryUrl"></a>

```python
upstream_registry_url: str
```

- *Type:* str

The upstream registry URL associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#upstream_registry_url | EcrPullThroughCacheRule#upstream_registry_url}

---

##### `upstream_repository_prefix`<sup>Optional</sup> <a name="upstream_repository_prefix" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.upstreamRepositoryPrefix"></a>

```python
upstream_repository_prefix: str
```

- *Type:* str

The upstream repository prefix associated with the pull through cache rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#upstream_repository_prefix | EcrPullThroughCacheRule#upstream_repository_prefix}

---

##### `upstream_role_arn`<sup>Optional</sup> <a name="upstream_role_arn" id="@cdktn/provider-awscc.ecrPullThroughCacheRule.EcrPullThroughCacheRuleConfig.property.upstreamRoleArn"></a>

```python
upstream_role_arn: str
```

- *Type:* str

The ARN of the IAM role that Amazon ECR assumes through the CustomRoleArn to authenticate to the ECR Public Premium upstream registry.

This role can be in a different account from the registry that you are configuring.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_pull_through_cache_rule#upstream_role_arn | EcrPullThroughCacheRule#upstream_role_arn}

---



