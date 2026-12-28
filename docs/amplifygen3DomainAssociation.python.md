# `amplifygen3DomainAssociation` Submodule <a name="`amplifygen3DomainAssociation` Submodule" id="@cdktn/provider-awscc.amplifygen3DomainAssociation"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3DomainAssociation <a name="Amplifygen3DomainAssociation" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association | awscc_amplifygen3_domain_association}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociation(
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
  dns_management_type: str,
  domain_name: str,
  routing: Amplifygen3DomainAssociationRouting,
  tags: IResolvable | typing.List[Amplifygen3DomainAssociationTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.appName">app_name</a></code> | <code>str</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.dnsManagementType">dns_management_type</a></code> | <code>str</code> | Who manages the domain's DNS records. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.domainName">domain_name</a></code> | <code>str</code> | The custom domain name. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.routing">routing</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a></code> | Where requests for the domain go. Specify exactly one of Alias and Redirect. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]</code> | Tags to apply to the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.appName"></a>

- *Type:* str

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#app_name | Amplifygen3DomainAssociation#app_name}

---

##### `dns_management_type`<sup>Required</sup> <a name="dns_management_type" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.dnsManagementType"></a>

- *Type:* str

Who manages the domain's DNS records.

ROUTE_53: the service creates them in a Route 53 hosted zone of the account. MANUAL: the customer creates the records. NS_DELEGATION: the service creates a hosted zone and the customer delegates the domain to its name servers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#dns_management_type | Amplifygen3DomainAssociation#dns_management_type}

---

##### `domain_name`<sup>Required</sup> <a name="domain_name" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.domainName"></a>

- *Type:* str

The custom domain name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#domain_name | Amplifygen3DomainAssociation#domain_name}

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.routing"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a>

Where requests for the domain go. Specify exactly one of Alias and Redirect.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#routing | Amplifygen3DomainAssociation#routing}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#tags | Amplifygen3DomainAssociation#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putRouting">put_routing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_routing` <a name="put_routing" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putRouting"></a>

```python
def put_routing(
  alias: Amplifygen3DomainAssociationRoutingAlias = None,
  redirect: Amplifygen3DomainAssociationRoutingRedirect = None
) -> None
```

###### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putRouting.parameter.alias"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a>

Routes the domain to an alias of an environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#alias | Amplifygen3DomainAssociation#alias}

---

###### `redirect`<sup>Optional</sup> <a name="redirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putRouting.parameter.redirect"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a>

Redirects requests for the domain to a URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#redirect | Amplifygen3DomainAssociation#redirect}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[Amplifygen3DomainAssociationTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]

---

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a Amplifygen3DomainAssociation resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isConstruct"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociation.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformElement"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociation.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformResource"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociation.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a Amplifygen3DomainAssociation resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the Amplifygen3DomainAssociation to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing Amplifygen3DomainAssociation that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3DomainAssociation to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainAssociationArn">domain_association_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference">Amplifygen3DomainAssociationRoutingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList">Amplifygen3DomainAssociationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.appNameInput">app_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dnsManagementTypeInput">dns_management_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainNameInput">domain_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.routingInput">routing_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.appName">app_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dnsManagementType">dns_management_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainName">domain_name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `domain_association_arn`<sup>Required</sup> <a name="domain_association_arn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainAssociationArn"></a>

```python
domain_association_arn: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.routing"></a>

```python
routing: Amplifygen3DomainAssociationRoutingOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference">Amplifygen3DomainAssociationRoutingOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tags"></a>

```python
tags: Amplifygen3DomainAssociationTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList">Amplifygen3DomainAssociationTagsList</a>

---

##### `app_name_input`<sup>Optional</sup> <a name="app_name_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.appNameInput"></a>

```python
app_name_input: str
```

- *Type:* str

---

##### `dns_management_type_input`<sup>Optional</sup> <a name="dns_management_type_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dnsManagementTypeInput"></a>

```python
dns_management_type_input: str
```

- *Type:* str

---

##### `domain_name_input`<sup>Optional</sup> <a name="domain_name_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainNameInput"></a>

```python
domain_name_input: str
```

- *Type:* str

---

##### `routing_input`<sup>Optional</sup> <a name="routing_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.routingInput"></a>

```python
routing_input: IResolvable | Amplifygen3DomainAssociationRouting
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a>

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[Amplifygen3DomainAssociationTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.appName"></a>

```python
app_name: str
```

- *Type:* str

---

##### `dns_management_type`<sup>Required</sup> <a name="dns_management_type" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.dnsManagementType"></a>

```python
dns_management_type: str
```

- *Type:* str

---

##### `domain_name`<sup>Required</sup> <a name="domain_name" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.domainName"></a>

```python
domain_name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociation.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3DomainAssociationConfig <a name="Amplifygen3DomainAssociationConfig" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  app_name: str,
  dns_management_type: str,
  domain_name: str,
  routing: Amplifygen3DomainAssociationRouting,
  tags: IResolvable | typing.List[Amplifygen3DomainAssociationTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.appName">app_name</a></code> | <code>str</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.dnsManagementType">dns_management_type</a></code> | <code>str</code> | Who manages the domain's DNS records. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.domainName">domain_name</a></code> | <code>str</code> | The custom domain name. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a></code> | Where requests for the domain go. Specify exactly one of Alias and Redirect. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]</code> | Tags to apply to the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.appName"></a>

```python
app_name: str
```

- *Type:* str

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#app_name | Amplifygen3DomainAssociation#app_name}

---

##### `dns_management_type`<sup>Required</sup> <a name="dns_management_type" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.dnsManagementType"></a>

```python
dns_management_type: str
```

- *Type:* str

Who manages the domain's DNS records.

ROUTE_53: the service creates them in a Route 53 hosted zone of the account. MANUAL: the customer creates the records. NS_DELEGATION: the service creates a hosted zone and the customer delegates the domain to its name servers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#dns_management_type | Amplifygen3DomainAssociation#dns_management_type}

---

##### `domain_name`<sup>Required</sup> <a name="domain_name" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.domainName"></a>

```python
domain_name: str
```

- *Type:* str

The custom domain name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#domain_name | Amplifygen3DomainAssociation#domain_name}

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.routing"></a>

```python
routing: Amplifygen3DomainAssociationRouting
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a>

Where requests for the domain go. Specify exactly one of Alias and Redirect.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#routing | Amplifygen3DomainAssociation#routing}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[Amplifygen3DomainAssociationTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#tags | Amplifygen3DomainAssociation#tags}

---

### Amplifygen3DomainAssociationRouting <a name="Amplifygen3DomainAssociationRouting" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting(
  alias: Amplifygen3DomainAssociationRoutingAlias = None,
  redirect: Amplifygen3DomainAssociationRoutingRedirect = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.property.alias">alias</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a></code> | Routes the domain to an alias of an environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.property.redirect">redirect</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a></code> | Redirects requests for the domain to a URL. |

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.property.alias"></a>

```python
alias: Amplifygen3DomainAssociationRoutingAlias
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a>

Routes the domain to an alias of an environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#alias | Amplifygen3DomainAssociation#alias}

---

##### `redirect`<sup>Optional</sup> <a name="redirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting.property.redirect"></a>

```python
redirect: Amplifygen3DomainAssociationRoutingRedirect
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a>

Redirects requests for the domain to a URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#redirect | Amplifygen3DomainAssociation#redirect}

---

### Amplifygen3DomainAssociationRoutingAlias <a name="Amplifygen3DomainAssociationRoutingAlias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias(
  alias_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias.property.aliasArn">alias_arn</a></code> | <code>str</code> | The ARN of the alias. |

---

##### `alias_arn`<sup>Optional</sup> <a name="alias_arn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias.property.aliasArn"></a>

```python
alias_arn: str
```

- *Type:* str

The ARN of the alias.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#alias_arn | Amplifygen3DomainAssociation#alias_arn}

---

### Amplifygen3DomainAssociationRoutingRedirect <a name="Amplifygen3DomainAssociationRoutingRedirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect(
  status_code: str = None,
  target_url: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.property.statusCode">status_code</a></code> | <code>str</code> | The HTTP status code of the redirect. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.property.targetUrl">target_url</a></code> | <code>str</code> | The URL to redirect to. |

---

##### `status_code`<sup>Optional</sup> <a name="status_code" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.property.statusCode"></a>

```python
status_code: str
```

- *Type:* str

The HTTP status code of the redirect.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#status_code | Amplifygen3DomainAssociation#status_code}

---

##### `target_url`<sup>Optional</sup> <a name="target_url" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect.property.targetUrl"></a>

```python
target_url: str
```

- *Type:* str

The URL to redirect to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#target_url | Amplifygen3DomainAssociation#target_url}

---

### Amplifygen3DomainAssociationTags <a name="Amplifygen3DomainAssociationTags" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.property.key">key</a></code> | <code>str</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.property.value">value</a></code> | <code>str</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.property.key"></a>

```python
key: str
```

- *Type:* str

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#key | Amplifygen3DomainAssociation#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags.property.value"></a>

```python
value: str
```

- *Type:* str

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#value | Amplifygen3DomainAssociation#value}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3DomainAssociationRoutingAliasOutputReference <a name="Amplifygen3DomainAssociationRoutingAliasOutputReference" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resetAliasArn">reset_alias_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_alias_arn` <a name="reset_alias_arn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.resetAliasArn"></a>

```python
def reset_alias_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.aliasArnInput">alias_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.aliasArn">alias_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `alias_arn_input`<sup>Optional</sup> <a name="alias_arn_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.aliasArnInput"></a>

```python
alias_arn_input: str
```

- *Type:* str

---

##### `alias_arn`<sup>Required</sup> <a name="alias_arn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.aliasArn"></a>

```python
alias_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3DomainAssociationRoutingAlias
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a>

---


### Amplifygen3DomainAssociationRoutingOutputReference <a name="Amplifygen3DomainAssociationRoutingOutputReference" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putAlias">put_alias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putRedirect">put_redirect</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resetAlias">reset_alias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resetRedirect">reset_redirect</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_alias` <a name="put_alias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putAlias"></a>

```python
def put_alias(
  alias_arn: str = None
) -> None
```

###### `alias_arn`<sup>Optional</sup> <a name="alias_arn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putAlias.parameter.aliasArn"></a>

- *Type:* str

The ARN of the alias.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#alias_arn | Amplifygen3DomainAssociation#alias_arn}

---

##### `put_redirect` <a name="put_redirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putRedirect"></a>

```python
def put_redirect(
  status_code: str = None,
  target_url: str = None
) -> None
```

###### `status_code`<sup>Optional</sup> <a name="status_code" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putRedirect.parameter.statusCode"></a>

- *Type:* str

The HTTP status code of the redirect.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#status_code | Amplifygen3DomainAssociation#status_code}

---

###### `target_url`<sup>Optional</sup> <a name="target_url" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.putRedirect.parameter.targetUrl"></a>

- *Type:* str

The URL to redirect to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_domain_association#target_url | Amplifygen3DomainAssociation#target_url}

---

##### `reset_alias` <a name="reset_alias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resetAlias"></a>

```python
def reset_alias() -> None
```

##### `reset_redirect` <a name="reset_redirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.resetRedirect"></a>

```python
def reset_redirect() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.alias">alias</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference">Amplifygen3DomainAssociationRoutingAliasOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.redirect">redirect</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference">Amplifygen3DomainAssociationRoutingRedirectOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.aliasInput">alias_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.redirectInput">redirect_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `alias`<sup>Required</sup> <a name="alias" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.alias"></a>

```python
alias: Amplifygen3DomainAssociationRoutingAliasOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAliasOutputReference">Amplifygen3DomainAssociationRoutingAliasOutputReference</a>

---

##### `redirect`<sup>Required</sup> <a name="redirect" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.redirect"></a>

```python
redirect: Amplifygen3DomainAssociationRoutingRedirectOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference">Amplifygen3DomainAssociationRoutingRedirectOutputReference</a>

---

##### `alias_input`<sup>Optional</sup> <a name="alias_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.aliasInput"></a>

```python
alias_input: IResolvable | Amplifygen3DomainAssociationRoutingAlias
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingAlias">Amplifygen3DomainAssociationRoutingAlias</a>

---

##### `redirect_input`<sup>Optional</sup> <a name="redirect_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.redirectInput"></a>

```python
redirect_input: IResolvable | Amplifygen3DomainAssociationRoutingRedirect
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3DomainAssociationRouting
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRouting">Amplifygen3DomainAssociationRouting</a>

---


### Amplifygen3DomainAssociationRoutingRedirectOutputReference <a name="Amplifygen3DomainAssociationRoutingRedirectOutputReference" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resetStatusCode">reset_status_code</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resetTargetUrl">reset_target_url</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_status_code` <a name="reset_status_code" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resetStatusCode"></a>

```python
def reset_status_code() -> None
```

##### `reset_target_url` <a name="reset_target_url" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.resetTargetUrl"></a>

```python
def reset_target_url() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.statusCodeInput">status_code_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.targetUrlInput">target_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.statusCode">status_code</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.targetUrl">target_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status_code_input`<sup>Optional</sup> <a name="status_code_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.statusCodeInput"></a>

```python
status_code_input: str
```

- *Type:* str

---

##### `target_url_input`<sup>Optional</sup> <a name="target_url_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.targetUrlInput"></a>

```python
target_url_input: str
```

- *Type:* str

---

##### `status_code`<sup>Required</sup> <a name="status_code" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.statusCode"></a>

```python
status_code: str
```

- *Type:* str

---

##### `target_url`<sup>Required</sup> <a name="target_url" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.targetUrl"></a>

```python
target_url: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirectOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3DomainAssociationRoutingRedirect
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationRoutingRedirect">Amplifygen3DomainAssociationRoutingRedirect</a>

---


### Amplifygen3DomainAssociationTagsList <a name="Amplifygen3DomainAssociationTagsList" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3DomainAssociationTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3DomainAssociationTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>]

---


### Amplifygen3DomainAssociationTagsOutputReference <a name="Amplifygen3DomainAssociationTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_domain_association

amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3DomainAssociationTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3DomainAssociation.Amplifygen3DomainAssociationTags">Amplifygen3DomainAssociationTags</a>

---



