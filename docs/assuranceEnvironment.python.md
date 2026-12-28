# `assuranceEnvironment` Submodule <a name="`assuranceEnvironment` Submodule" id="@cdktn/provider-awscc.assuranceEnvironment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AssuranceEnvironment <a name="AssuranceEnvironment" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment | awscc_assurance_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironment(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  environment_name: str,
  description: str = None,
  domain_prefix: str = None,
  environment_scope: str = None,
  identity_store: AssuranceEnvironmentIdentityStore = None,
  kms_key_arn: str = None,
  operator_role: str = None,
  organizational_unit_ids: typing.List[str] = None,
  regions: typing.List[str] = None,
  tags: IResolvable | typing.List[AssuranceEnvironmentTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.environmentName">environment_name</a></code> | <code>str</code> | The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.description">description</a></code> | <code>str</code> | Human-readable description of the environment. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.domainPrefix">domain_prefix</a></code> | <code>str</code> | Domain prefix for the environment portal URL. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.environmentScope">environment_scope</a></code> | <code>str</code> | The set of AWS accounts the environment evaluates. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.identityStore">identity_store</a></code> | <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a></code> | Identity store configuration for the environment. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | ARN of a customer-managed KMS key for evidence encryption. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.operatorRole">operator_role</a></code> | <code>str</code> | ARN of the IAM operator role used by AWS Assurance. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.organizationalUnitIds">organizational_unit_ids</a></code> | <code>typing.List[str]</code> | Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.regions">regions</a></code> | <code>typing.List[str]</code> | List of AWS regions in scope for evaluation. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]</code> | The tags associated with the environment. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.environmentName"></a>

- *Type:* str

The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#environment_name | AssuranceEnvironment#environment_name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.description"></a>

- *Type:* str

Human-readable description of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#description | AssuranceEnvironment#description}

---

##### `domain_prefix`<sup>Optional</sup> <a name="domain_prefix" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.domainPrefix"></a>

- *Type:* str

Domain prefix for the environment portal URL.

Must start with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a lowercase letter or digit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#domain_prefix | AssuranceEnvironment#domain_prefix}

---

##### `environment_scope`<sup>Optional</sup> <a name="environment_scope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.environmentScope"></a>

- *Type:* str

The set of AWS accounts the environment evaluates.

ORGANIZATION evaluates the member accounts of the caller's AWS Organization and is created in the organization's management account; SINGLE_ACCOUNT evaluates only the caller's account. Defaults to SINGLE_ACCOUNT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#environment_scope | AssuranceEnvironment#environment_scope}

---

##### `identity_store`<sup>Optional</sup> <a name="identity_store" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.identityStore"></a>

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

Identity store configuration for the environment.

AWS Assurance creates and manages the IAM Identity Center application on the customer's behalf.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#identity_store | AssuranceEnvironment#identity_store}

---

##### `kms_key_arn`<sup>Optional</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.kmsKeyArn"></a>

- *Type:* str

ARN of a customer-managed KMS key for evidence encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#kms_key_arn | AssuranceEnvironment#kms_key_arn}

---

##### `operator_role`<sup>Optional</sup> <a name="operator_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.operatorRole"></a>

- *Type:* str

ARN of the IAM operator role used by AWS Assurance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#operator_role | AssuranceEnvironment#operator_role}

---

##### `organizational_unit_ids`<sup>Optional</sup> <a name="organizational_unit_ids" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.organizationalUnitIds"></a>

- *Type:* typing.List[str]

Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#organizational_unit_ids | AssuranceEnvironment#organizational_unit_ids}

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.regions"></a>

- *Type:* typing.List[str]

List of AWS regions in scope for evaluation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#regions | AssuranceEnvironment#regions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]

The tags associated with the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#tags | AssuranceEnvironment#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putIdentityStore">put_identity_store</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetDomainPrefix">reset_domain_prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetEnvironmentScope">reset_environment_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetIdentityStore">reset_identity_store</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetKmsKeyArn">reset_kms_key_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOperatorRole">reset_operator_role</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOrganizationalUnitIds">reset_organizational_unit_ids</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetRegions">reset_regions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_identity_store` <a name="put_identity_store" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putIdentityStore"></a>

```python
def put_identity_store(
  identity_center_role: str = None,
  instance_arn: str = None
) -> None
```

###### `identity_center_role`<sup>Optional</sup> <a name="identity_center_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putIdentityStore.parameter.identityCenterRole"></a>

- *Type:* str

IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#identity_center_role | AssuranceEnvironment#identity_center_role}

---

###### `instance_arn`<sup>Optional</sup> <a name="instance_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putIdentityStore.parameter.instanceArn"></a>

- *Type:* str

ARN of the customer's IAM Identity Center instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#instance_arn | AssuranceEnvironment#instance_arn}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[AssuranceEnvironmentTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]

---

##### `reset_description` <a name="reset_description" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_domain_prefix` <a name="reset_domain_prefix" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetDomainPrefix"></a>

```python
def reset_domain_prefix() -> None
```

##### `reset_environment_scope` <a name="reset_environment_scope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetEnvironmentScope"></a>

```python
def reset_environment_scope() -> None
```

##### `reset_identity_store` <a name="reset_identity_store" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetIdentityStore"></a>

```python
def reset_identity_store() -> None
```

##### `reset_kms_key_arn` <a name="reset_kms_key_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetKmsKeyArn"></a>

```python
def reset_kms_key_arn() -> None
```

##### `reset_operator_role` <a name="reset_operator_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOperatorRole"></a>

```python
def reset_operator_role() -> None
```

##### `reset_organizational_unit_ids` <a name="reset_organizational_unit_ids" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetOrganizationalUnitIds"></a>

```python
def reset_organizational_unit_ids() -> None
```

##### `reset_regions` <a name="reset_regions" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetRegions"></a>

```python
def reset_regions() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AssuranceEnvironment resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isConstruct"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironment.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformElement"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironment.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformResource"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironment.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironment.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AssuranceEnvironment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AssuranceEnvironment to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AssuranceEnvironment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AssuranceEnvironment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentArn">environment_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentId">environment_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.identityStore">identity_store</a></code> | <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference">AssuranceEnvironmentIdentityStoreOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.serviceRole">service_role</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList">AssuranceEnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.domainPrefixInput">domain_prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentNameInput">environment_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentScopeInput">environment_scope_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.identityStoreInput">identity_store_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.kmsKeyArnInput">kms_key_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.operatorRoleInput">operator_role_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.organizationalUnitIdsInput">organizational_unit_ids_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.regionsInput">regions_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.domainPrefix">domain_prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentName">environment_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentScope">environment_scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.operatorRole">operator_role</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.organizationalUnitIds">organizational_unit_ids</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.regions">regions</a></code> | <code>typing.List[str]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `environment_arn`<sup>Required</sup> <a name="environment_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentArn"></a>

```python
environment_arn: str
```

- *Type:* str

---

##### `environment_id`<sup>Required</sup> <a name="environment_id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentId"></a>

```python
environment_id: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `identity_store`<sup>Required</sup> <a name="identity_store" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.identityStore"></a>

```python
identity_store: AssuranceEnvironmentIdentityStoreOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference">AssuranceEnvironmentIdentityStoreOutputReference</a>

---

##### `service_role`<sup>Required</sup> <a name="service_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.serviceRole"></a>

```python
service_role: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tags"></a>

```python
tags: AssuranceEnvironmentTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList">AssuranceEnvironmentTagsList</a>

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `domain_prefix_input`<sup>Optional</sup> <a name="domain_prefix_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.domainPrefixInput"></a>

```python
domain_prefix_input: str
```

- *Type:* str

---

##### `environment_name_input`<sup>Optional</sup> <a name="environment_name_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentNameInput"></a>

```python
environment_name_input: str
```

- *Type:* str

---

##### `environment_scope_input`<sup>Optional</sup> <a name="environment_scope_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentScopeInput"></a>

```python
environment_scope_input: str
```

- *Type:* str

---

##### `identity_store_input`<sup>Optional</sup> <a name="identity_store_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.identityStoreInput"></a>

```python
identity_store_input: IResolvable | AssuranceEnvironmentIdentityStore
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

---

##### `kms_key_arn_input`<sup>Optional</sup> <a name="kms_key_arn_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.kmsKeyArnInput"></a>

```python
kms_key_arn_input: str
```

- *Type:* str

---

##### `operator_role_input`<sup>Optional</sup> <a name="operator_role_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.operatorRoleInput"></a>

```python
operator_role_input: str
```

- *Type:* str

---

##### `organizational_unit_ids_input`<sup>Optional</sup> <a name="organizational_unit_ids_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.organizationalUnitIdsInput"></a>

```python
organizational_unit_ids_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `regions_input`<sup>Optional</sup> <a name="regions_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.regionsInput"></a>

```python
regions_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[AssuranceEnvironmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `domain_prefix`<sup>Required</sup> <a name="domain_prefix" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.domainPrefix"></a>

```python
domain_prefix: str
```

- *Type:* str

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentName"></a>

```python
environment_name: str
```

- *Type:* str

---

##### `environment_scope`<sup>Required</sup> <a name="environment_scope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.environmentScope"></a>

```python
environment_scope: str
```

- *Type:* str

---

##### `kms_key_arn`<sup>Required</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.kmsKeyArn"></a>

```python
kms_key_arn: str
```

- *Type:* str

---

##### `operator_role`<sup>Required</sup> <a name="operator_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.operatorRole"></a>

```python
operator_role: str
```

- *Type:* str

---

##### `organizational_unit_ids`<sup>Required</sup> <a name="organizational_unit_ids" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.organizationalUnitIds"></a>

```python
organizational_unit_ids: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.regions"></a>

```python
regions: typing.List[str]
```

- *Type:* typing.List[str]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironment.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AssuranceEnvironmentConfig <a name="AssuranceEnvironmentConfig" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.Initializer"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironmentConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  environment_name: str,
  description: str = None,
  domain_prefix: str = None,
  environment_scope: str = None,
  identity_store: AssuranceEnvironmentIdentityStore = None,
  kms_key_arn: str = None,
  operator_role: str = None,
  organizational_unit_ids: typing.List[str] = None,
  regions: typing.List[str] = None,
  tags: IResolvable | typing.List[AssuranceEnvironmentTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.environmentName">environment_name</a></code> | <code>str</code> | The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.description">description</a></code> | <code>str</code> | Human-readable description of the environment. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.domainPrefix">domain_prefix</a></code> | <code>str</code> | Domain prefix for the environment portal URL. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.environmentScope">environment_scope</a></code> | <code>str</code> | The set of AWS accounts the environment evaluates. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.identityStore">identity_store</a></code> | <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a></code> | Identity store configuration for the environment. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.kmsKeyArn">kms_key_arn</a></code> | <code>str</code> | ARN of a customer-managed KMS key for evidence encryption. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.operatorRole">operator_role</a></code> | <code>str</code> | ARN of the IAM operator role used by AWS Assurance. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.organizationalUnitIds">organizational_unit_ids</a></code> | <code>typing.List[str]</code> | Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.regions">regions</a></code> | <code>typing.List[str]</code> | List of AWS regions in scope for evaluation. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]</code> | The tags associated with the environment. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.environmentName"></a>

```python
environment_name: str
```

- *Type:* str

The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#environment_name | AssuranceEnvironment#environment_name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.description"></a>

```python
description: str
```

- *Type:* str

Human-readable description of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#description | AssuranceEnvironment#description}

---

##### `domain_prefix`<sup>Optional</sup> <a name="domain_prefix" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.domainPrefix"></a>

```python
domain_prefix: str
```

- *Type:* str

Domain prefix for the environment portal URL.

Must start with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a lowercase letter or digit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#domain_prefix | AssuranceEnvironment#domain_prefix}

---

##### `environment_scope`<sup>Optional</sup> <a name="environment_scope" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.environmentScope"></a>

```python
environment_scope: str
```

- *Type:* str

The set of AWS accounts the environment evaluates.

ORGANIZATION evaluates the member accounts of the caller's AWS Organization and is created in the organization's management account; SINGLE_ACCOUNT evaluates only the caller's account. Defaults to SINGLE_ACCOUNT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#environment_scope | AssuranceEnvironment#environment_scope}

---

##### `identity_store`<sup>Optional</sup> <a name="identity_store" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.identityStore"></a>

```python
identity_store: AssuranceEnvironmentIdentityStore
```

- *Type:* <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

Identity store configuration for the environment.

AWS Assurance creates and manages the IAM Identity Center application on the customer's behalf.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#identity_store | AssuranceEnvironment#identity_store}

---

##### `kms_key_arn`<sup>Optional</sup> <a name="kms_key_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.kmsKeyArn"></a>

```python
kms_key_arn: str
```

- *Type:* str

ARN of a customer-managed KMS key for evidence encryption.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#kms_key_arn | AssuranceEnvironment#kms_key_arn}

---

##### `operator_role`<sup>Optional</sup> <a name="operator_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.operatorRole"></a>

```python
operator_role: str
```

- *Type:* str

ARN of the IAM operator role used by AWS Assurance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#operator_role | AssuranceEnvironment#operator_role}

---

##### `organizational_unit_ids`<sup>Optional</sup> <a name="organizational_unit_ids" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.organizationalUnitIds"></a>

```python
organizational_unit_ids: typing.List[str]
```

- *Type:* typing.List[str]

Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#organizational_unit_ids | AssuranceEnvironment#organizational_unit_ids}

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.regions"></a>

```python
regions: typing.List[str]
```

- *Type:* typing.List[str]

List of AWS regions in scope for evaluation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#regions | AssuranceEnvironment#regions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[AssuranceEnvironmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]

The tags associated with the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#tags | AssuranceEnvironment#tags}

---

### AssuranceEnvironmentIdentityStore <a name="AssuranceEnvironmentIdentityStore" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.Initializer"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironmentIdentityStore(
  identity_center_role: str = None,
  instance_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.property.identityCenterRole">identity_center_role</a></code> | <code>str</code> | IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.property.instanceArn">instance_arn</a></code> | <code>str</code> | ARN of the customer's IAM Identity Center instance. |

---

##### `identity_center_role`<sup>Optional</sup> <a name="identity_center_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.property.identityCenterRole"></a>

```python
identity_center_role: str
```

- *Type:* str

IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#identity_center_role | AssuranceEnvironment#identity_center_role}

---

##### `instance_arn`<sup>Optional</sup> <a name="instance_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore.property.instanceArn"></a>

```python
instance_arn: str
```

- *Type:* str

ARN of the customer's IAM Identity Center instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#instance_arn | AssuranceEnvironment#instance_arn}

---

### AssuranceEnvironmentTags <a name="AssuranceEnvironmentTags" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.Initializer"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironmentTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.property.key">key</a></code> | <code>str</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.property.value">value</a></code> | <code>str</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.property.key"></a>

```python
key: str
```

- *Type:* str

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#key | AssuranceEnvironment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags.property.value"></a>

```python
value: str
```

- *Type:* str

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/assurance_environment#value | AssuranceEnvironment#value}

---

## Classes <a name="Classes" id="Classes"></a>

### AssuranceEnvironmentIdentityStoreOutputReference <a name="AssuranceEnvironmentIdentityStoreOutputReference" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resetIdentityCenterRole">reset_identity_center_role</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resetInstanceArn">reset_instance_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_identity_center_role` <a name="reset_identity_center_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resetIdentityCenterRole"></a>

```python
def reset_identity_center_role() -> None
```

##### `reset_instance_arn` <a name="reset_instance_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.resetInstanceArn"></a>

```python
def reset_instance_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.applicationArn">application_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.region">region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.identityCenterRoleInput">identity_center_role_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.instanceArnInput">instance_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.identityCenterRole">identity_center_role</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.instanceArn">instance_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `application_arn`<sup>Required</sup> <a name="application_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.applicationArn"></a>

```python
application_arn: str
```

- *Type:* str

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.region"></a>

```python
region: str
```

- *Type:* str

---

##### `identity_center_role_input`<sup>Optional</sup> <a name="identity_center_role_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.identityCenterRoleInput"></a>

```python
identity_center_role_input: str
```

- *Type:* str

---

##### `instance_arn_input`<sup>Optional</sup> <a name="instance_arn_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.instanceArnInput"></a>

```python
instance_arn_input: str
```

- *Type:* str

---

##### `identity_center_role`<sup>Required</sup> <a name="identity_center_role" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.identityCenterRole"></a>

```python
identity_center_role: str
```

- *Type:* str

---

##### `instance_arn`<sup>Required</sup> <a name="instance_arn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.instanceArn"></a>

```python
instance_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStoreOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AssuranceEnvironmentIdentityStore
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentIdentityStore">AssuranceEnvironmentIdentityStore</a>

---


### AssuranceEnvironmentTagsList <a name="AssuranceEnvironmentTagsList" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironmentTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> AssuranceEnvironmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[AssuranceEnvironmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>]

---


### AssuranceEnvironmentTagsOutputReference <a name="AssuranceEnvironmentTagsOutputReference" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import assurance_environment

assuranceEnvironment.AssuranceEnvironmentTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AssuranceEnvironmentTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.assuranceEnvironment.AssuranceEnvironmentTags">AssuranceEnvironmentTags</a>

---



