# `ecrPublicPremiumRepository` Submodule <a name="`ecrPublicPremiumRepository` Submodule" id="@cdktn/provider-awscc.ecrPublicPremiumRepository"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EcrPublicPremiumRepository <a name="EcrPublicPremiumRepository" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository | awscc_ecr_public_premium_repository}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepository(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  marketplace_products: typing.List[str],
  repository_name: str,
  repository_catalog_data: EcrPublicPremiumRepositoryRepositoryCatalogData = None,
  repository_policy_text: str = None,
  state: str = None,
  tags: IResolvable | typing.List[EcrPublicPremiumRepositoryTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.marketplaceProducts">marketplace_products</a></code> | <code>typing.List[str]</code> | The IDs of the AWS Marketplace products that grant access to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryName">repository_name</a></code> | <code>str</code> | The name to use for the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryCatalogData">repository_catalog_data</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | The details about the premium repository that are displayed in the Amazon ECR Public Gallery. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryPolicyText">repository_policy_text</a></code> | <code>str</code> | The JSON repository policy text to apply to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.state">state</a></code> | <code>str</code> | The state of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]</code> | An array of key-value pairs to apply to this resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `marketplace_products`<sup>Required</sup> <a name="marketplace_products" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.marketplaceProducts"></a>

- *Type:* typing.List[str]

The IDs of the AWS Marketplace products that grant access to the premium repository.

Buyers entitled to any of these products can pull from the repository. You must own each product as an AWS Marketplace seller.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#marketplace_products | EcrPublicPremiumRepository#marketplace_products}

---

##### `repository_name`<sup>Required</sup> <a name="repository_name" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryName"></a>

- *Type:* str

The name to use for the premium repository.

The repository name may be specified on its own (such as nginx-web-app) or it can be prepended with a namespace to group the repository into a category (such as project-a/nginx-web-app). You can't change the name after the repository is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_name | EcrPublicPremiumRepository#repository_name}

---

##### `repository_catalog_data`<sup>Optional</sup> <a name="repository_catalog_data" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryCatalogData"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

The details about the premium repository that are displayed in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_catalog_data | EcrPublicPremiumRepository#repository_catalog_data}

---

##### `repository_policy_text`<sup>Optional</sup> <a name="repository_policy_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.repositoryPolicyText"></a>

- *Type:* str

The JSON repository policy text to apply to the premium repository.

The policy controls access for the publisher's principals. It doesn't control which buyers can pull images; their AWS Marketplace entitlements do. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policy-examples.html in the Amazon ECR Public User Guide.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_policy_text | EcrPublicPremiumRepository#repository_policy_text}

---

##### `state`<sup>Optional</sup> <a name="state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.state"></a>

- *Type:* str

The state of the premium repository.

In DRAFT, only the publisher can access the repository. In AVAILABLE, entitled buyers can pull from the repository and it can appear in the Amazon ECR Public Gallery. In HIDDEN, entitled buyers can still pull but the repository doesn't appear in the Gallery. You can create a repository in DRAFT or AVAILABLE, but not HIDDEN. If you don't specify a state, the repository is created in DRAFT. You can change DRAFT to AVAILABLE, and AVAILABLE to or from HIDDEN. You can't change the state back to DRAFT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#state | EcrPublicPremiumRepository#state}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#tags | EcrPublicPremiumRepository#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData">put_repository_catalog_data</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData">reset_repository_catalog_data</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText">reset_repository_policy_text</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState">reset_state</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_repository_catalog_data` <a name="put_repository_catalog_data" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData"></a>

```python
def put_repository_catalog_data(
  about_text: str = None,
  architectures: typing.List[str] = None,
  categories: typing.List[str] = None,
  operating_systems: typing.List[str] = None,
  repository_description: str = None,
  usage_text: str = None
) -> None
```

###### `about_text`<sup>Optional</sup> <a name="about_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.aboutText"></a>

- *Type:* str

Provide a detailed description of the repository.

Identify what is included in the repository, any licensing details, or other relevant information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#about_text | EcrPublicPremiumRepository#about_text}

---

###### `architectures`<sup>Optional</sup> <a name="architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.architectures"></a>

- *Type:* typing.List[str]

Select the system architectures that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#architectures | EcrPublicPremiumRepository#architectures}

---

###### `categories`<sup>Optional</sup> <a name="categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.categories"></a>

- *Type:* typing.List[str]

Select up to three categories that describe the images in your repository.

Categories help buyers find the repository in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#categories | EcrPublicPremiumRepository#categories}

---

###### `operating_systems`<sup>Optional</sup> <a name="operating_systems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.operatingSystems"></a>

- *Type:* typing.List[str]

Select the operating systems that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#operating_systems | EcrPublicPremiumRepository#operating_systems}

---

###### `repository_description`<sup>Optional</sup> <a name="repository_description" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.repositoryDescription"></a>

- *Type:* str

The description of the premium repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_description | EcrPublicPremiumRepository#repository_description}

---

###### `usage_text`<sup>Optional</sup> <a name="usage_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.usageText"></a>

- *Type:* str

Provide detailed information about how to use the images in the repository.

This provides context, support information, and additional usage details for users of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#usage_text | EcrPublicPremiumRepository#usage_text}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[EcrPublicPremiumRepositoryTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]

---

##### `reset_repository_catalog_data` <a name="reset_repository_catalog_data" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData"></a>

```python
def reset_repository_catalog_data() -> None
```

##### `reset_repository_policy_text` <a name="reset_repository_policy_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText"></a>

```python
def reset_repository_policy_text() -> None
```

##### `reset_state` <a name="reset_state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState"></a>

```python
def reset_state() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepository.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepository.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepository.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepository.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the EcrPublicPremiumRepository to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing EcrPublicPremiumRepository that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the EcrPublicPremiumRepository to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData">repository_catalog_data</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri">repository_uri</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput">marketplace_products_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput">repository_catalog_data_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput">repository_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput">repository_policy_text_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput">state_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts">marketplace_products</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName">repository_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText">repository_policy_text</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state">state</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `repository_catalog_data`<sup>Required</sup> <a name="repository_catalog_data" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData"></a>

```python
repository_catalog_data: EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a>

---

##### `repository_uri`<sup>Required</sup> <a name="repository_uri" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri"></a>

```python
repository_uri: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags"></a>

```python
tags: EcrPublicPremiumRepositoryTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a>

---

##### `marketplace_products_input`<sup>Optional</sup> <a name="marketplace_products_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput"></a>

```python
marketplace_products_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `repository_catalog_data_input`<sup>Optional</sup> <a name="repository_catalog_data_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput"></a>

```python
repository_catalog_data_input: IResolvable | EcrPublicPremiumRepositoryRepositoryCatalogData
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---

##### `repository_name_input`<sup>Optional</sup> <a name="repository_name_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput"></a>

```python
repository_name_input: str
```

- *Type:* str

---

##### `repository_policy_text_input`<sup>Optional</sup> <a name="repository_policy_text_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput"></a>

```python
repository_policy_text_input: str
```

- *Type:* str

---

##### `state_input`<sup>Optional</sup> <a name="state_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput"></a>

```python
state_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[EcrPublicPremiumRepositoryTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]

---

##### `marketplace_products`<sup>Required</sup> <a name="marketplace_products" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts"></a>

```python
marketplace_products: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `repository_name`<sup>Required</sup> <a name="repository_name" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName"></a>

```python
repository_name: str
```

- *Type:* str

---

##### `repository_policy_text`<sup>Required</sup> <a name="repository_policy_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText"></a>

```python
repository_policy_text: str
```

- *Type:* str

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state"></a>

```python
state: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### EcrPublicPremiumRepositoryConfig <a name="EcrPublicPremiumRepositoryConfig" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  marketplace_products: typing.List[str],
  repository_name: str,
  repository_catalog_data: EcrPublicPremiumRepositoryRepositoryCatalogData = None,
  repository_policy_text: str = None,
  state: str = None,
  tags: IResolvable | typing.List[EcrPublicPremiumRepositoryTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts">marketplace_products</a></code> | <code>typing.List[str]</code> | The IDs of the AWS Marketplace products that grant access to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName">repository_name</a></code> | <code>str</code> | The name to use for the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData">repository_catalog_data</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | The details about the premium repository that are displayed in the Amazon ECR Public Gallery. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText">repository_policy_text</a></code> | <code>str</code> | The JSON repository policy text to apply to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state">state</a></code> | <code>str</code> | The state of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]</code> | An array of key-value pairs to apply to this resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `marketplace_products`<sup>Required</sup> <a name="marketplace_products" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts"></a>

```python
marketplace_products: typing.List[str]
```

- *Type:* typing.List[str]

The IDs of the AWS Marketplace products that grant access to the premium repository.

Buyers entitled to any of these products can pull from the repository. You must own each product as an AWS Marketplace seller.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#marketplace_products | EcrPublicPremiumRepository#marketplace_products}

---

##### `repository_name`<sup>Required</sup> <a name="repository_name" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName"></a>

```python
repository_name: str
```

- *Type:* str

The name to use for the premium repository.

The repository name may be specified on its own (such as nginx-web-app) or it can be prepended with a namespace to group the repository into a category (such as project-a/nginx-web-app). You can't change the name after the repository is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_name | EcrPublicPremiumRepository#repository_name}

---

##### `repository_catalog_data`<sup>Optional</sup> <a name="repository_catalog_data" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData"></a>

```python
repository_catalog_data: EcrPublicPremiumRepositoryRepositoryCatalogData
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

The details about the premium repository that are displayed in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_catalog_data | EcrPublicPremiumRepository#repository_catalog_data}

---

##### `repository_policy_text`<sup>Optional</sup> <a name="repository_policy_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText"></a>

```python
repository_policy_text: str
```

- *Type:* str

The JSON repository policy text to apply to the premium repository.

The policy controls access for the publisher's principals. It doesn't control which buyers can pull images; their AWS Marketplace entitlements do. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policy-examples.html in the Amazon ECR Public User Guide.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_policy_text | EcrPublicPremiumRepository#repository_policy_text}

---

##### `state`<sup>Optional</sup> <a name="state" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state"></a>

```python
state: str
```

- *Type:* str

The state of the premium repository.

In DRAFT, only the publisher can access the repository. In AVAILABLE, entitled buyers can pull from the repository and it can appear in the Amazon ECR Public Gallery. In HIDDEN, entitled buyers can still pull but the repository doesn't appear in the Gallery. You can create a repository in DRAFT or AVAILABLE, but not HIDDEN. If you don't specify a state, the repository is created in DRAFT. You can change DRAFT to AVAILABLE, and AVAILABLE to or from HIDDEN. You can't change the state back to DRAFT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#state | EcrPublicPremiumRepository#state}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[EcrPublicPremiumRepositoryTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#tags | EcrPublicPremiumRepository#tags}

---

### EcrPublicPremiumRepositoryRepositoryCatalogData <a name="EcrPublicPremiumRepositoryRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData(
  about_text: str = None,
  architectures: typing.List[str] = None,
  categories: typing.List[str] = None,
  operating_systems: typing.List[str] = None,
  repository_description: str = None,
  usage_text: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText">about_text</a></code> | <code>str</code> | Provide a detailed description of the repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures">architectures</a></code> | <code>typing.List[str]</code> | Select the system architectures that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories">categories</a></code> | <code>typing.List[str]</code> | Select up to three categories that describe the images in your repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems">operating_systems</a></code> | <code>typing.List[str]</code> | Select the operating systems that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription">repository_description</a></code> | <code>str</code> | The description of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText">usage_text</a></code> | <code>str</code> | Provide detailed information about how to use the images in the repository. |

---

##### `about_text`<sup>Optional</sup> <a name="about_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText"></a>

```python
about_text: str
```

- *Type:* str

Provide a detailed description of the repository.

Identify what is included in the repository, any licensing details, or other relevant information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#about_text | EcrPublicPremiumRepository#about_text}

---

##### `architectures`<sup>Optional</sup> <a name="architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures"></a>

```python
architectures: typing.List[str]
```

- *Type:* typing.List[str]

Select the system architectures that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#architectures | EcrPublicPremiumRepository#architectures}

---

##### `categories`<sup>Optional</sup> <a name="categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories"></a>

```python
categories: typing.List[str]
```

- *Type:* typing.List[str]

Select up to three categories that describe the images in your repository.

Categories help buyers find the repository in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#categories | EcrPublicPremiumRepository#categories}

---

##### `operating_systems`<sup>Optional</sup> <a name="operating_systems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems"></a>

```python
operating_systems: typing.List[str]
```

- *Type:* typing.List[str]

Select the operating systems that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#operating_systems | EcrPublicPremiumRepository#operating_systems}

---

##### `repository_description`<sup>Optional</sup> <a name="repository_description" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription"></a>

```python
repository_description: str
```

- *Type:* str

The description of the premium repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_description | EcrPublicPremiumRepository#repository_description}

---

##### `usage_text`<sup>Optional</sup> <a name="usage_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText"></a>

```python
usage_text: str
```

- *Type:* str

Provide detailed information about how to use the images in the repository.

This provides context, support information, and additional usage details for users of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#usage_text | EcrPublicPremiumRepository#usage_text}

---

### EcrPublicPremiumRepositoryTags <a name="EcrPublicPremiumRepositoryTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key">key</a></code> | <code>str</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value">value</a></code> | <code>str</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key name of the tag.

You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#key | EcrPublicPremiumRepository#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value for the tag.

You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#value | EcrPublicPremiumRepository#value}

---

## Classes <a name="Classes" id="Classes"></a>

### EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference <a name="EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText">reset_about_text</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures">reset_architectures</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories">reset_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems">reset_operating_systems</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription">reset_repository_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText">reset_usage_text</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_about_text` <a name="reset_about_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText"></a>

```python
def reset_about_text() -> None
```

##### `reset_architectures` <a name="reset_architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures"></a>

```python
def reset_architectures() -> None
```

##### `reset_categories` <a name="reset_categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories"></a>

```python
def reset_categories() -> None
```

##### `reset_operating_systems` <a name="reset_operating_systems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems"></a>

```python
def reset_operating_systems() -> None
```

##### `reset_repository_description` <a name="reset_repository_description" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription"></a>

```python
def reset_repository_description() -> None
```

##### `reset_usage_text` <a name="reset_usage_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText"></a>

```python
def reset_usage_text() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput">about_text_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput">architectures_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput">categories_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput">operating_systems_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput">repository_description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput">usage_text_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText">about_text</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures">architectures</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories">categories</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems">operating_systems</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription">repository_description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText">usage_text</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `about_text_input`<sup>Optional</sup> <a name="about_text_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput"></a>

```python
about_text_input: str
```

- *Type:* str

---

##### `architectures_input`<sup>Optional</sup> <a name="architectures_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput"></a>

```python
architectures_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `categories_input`<sup>Optional</sup> <a name="categories_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput"></a>

```python
categories_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `operating_systems_input`<sup>Optional</sup> <a name="operating_systems_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput"></a>

```python
operating_systems_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `repository_description_input`<sup>Optional</sup> <a name="repository_description_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput"></a>

```python
repository_description_input: str
```

- *Type:* str

---

##### `usage_text_input`<sup>Optional</sup> <a name="usage_text_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput"></a>

```python
usage_text_input: str
```

- *Type:* str

---

##### `about_text`<sup>Required</sup> <a name="about_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText"></a>

```python
about_text: str
```

- *Type:* str

---

##### `architectures`<sup>Required</sup> <a name="architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures"></a>

```python
architectures: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories"></a>

```python
categories: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `operating_systems`<sup>Required</sup> <a name="operating_systems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems"></a>

```python
operating_systems: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `repository_description`<sup>Required</sup> <a name="repository_description" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription"></a>

```python
repository_description: str
```

- *Type:* str

---

##### `usage_text`<sup>Required</sup> <a name="usage_text" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText"></a>

```python
usage_text: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EcrPublicPremiumRepositoryRepositoryCatalogData
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---


### EcrPublicPremiumRepositoryTagsList <a name="EcrPublicPremiumRepositoryTagsList" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> EcrPublicPremiumRepositoryTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[EcrPublicPremiumRepositoryTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>]

---


### EcrPublicPremiumRepositoryTagsOutputReference <a name="EcrPublicPremiumRepositoryTagsOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import ecr_public_premium_repository

ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EcrPublicPremiumRepositoryTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags">EcrPublicPremiumRepositoryTags</a>

---



