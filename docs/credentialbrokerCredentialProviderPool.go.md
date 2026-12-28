# `credentialbrokerCredentialProviderPool` Submodule <a name="`credentialbrokerCredentialProviderPool` Submodule" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CredentialbrokerCredentialProviderPool <a name="CredentialbrokerCredentialProviderPool" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool | awscc_credentialbroker_credential_provider_pool}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.NewCredentialbrokerCredentialProviderPool(scope Construct, id *string, config CredentialbrokerCredentialProviderPoolConfig) CredentialbrokerCredentialProviderPool
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig">CredentialbrokerCredentialProviderPoolConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig">CredentialbrokerCredentialProviderPoolConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration">PutEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration">PutIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration">ResetEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration">ResetIdentityCenterConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutEncryptionConfiguration` <a name="PutEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration"></a>

```go
func PutEncryptionConfiguration(value CredentialbrokerCredentialProviderPoolEncryptionConfiguration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putEncryptionConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---

##### `PutIdentityCenterConfiguration` <a name="PutIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration"></a>

```go
func PutIdentityCenterConfiguration(value CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putIdentityCenterConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags"></a>

```go
func PutTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.putTags.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetEncryptionConfiguration` <a name="ResetEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetEncryptionConfiguration"></a>

```go
func ResetEncryptionConfiguration()
```

##### `ResetIdentityCenterConfiguration` <a name="ResetIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetIdentityCenterConfiguration"></a>

```go
func ResetIdentityCenterConfiguration()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.resetTags"></a>

```go
func ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPool_IsConstruct(x interface{}) *bool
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

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPool_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPool_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPool_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a CredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the CredentialbrokerCredentialProviderPool to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing CredentialbrokerCredentialProviderPool that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the CredentialbrokerCredentialProviderPool to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn">CredentialProviderPoolArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier">CredentialProviderPoolIdentifier</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration">EncryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn">IdentityCenterApplicationArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration">IdentityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput">EncryptionConfigurationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput">IdentityCenterConfigurationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `CredentialProviderPoolArn`<sup>Required</sup> <a name="CredentialProviderPoolArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn"></a>

```go
func CredentialProviderPoolArn() *string
```

- *Type:* *string

---

##### `CredentialProviderPoolIdentifier`<sup>Required</sup> <a name="CredentialProviderPoolIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier"></a>

```go
func CredentialProviderPoolIdentifier() *string
```

- *Type:* *string

---

##### `EncryptionConfiguration`<sup>Required</sup> <a name="EncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfiguration"></a>

```go
func EncryptionConfiguration() CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `IdentityCenterApplicationArn`<sup>Required</sup> <a name="IdentityCenterApplicationArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn"></a>

```go
func IdentityCenterApplicationArn() *string
```

- *Type:* *string

---

##### `IdentityCenterConfiguration`<sup>Required</sup> <a name="IdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfiguration"></a>

```go
func IdentityCenterConfiguration() CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a>

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tags"></a>

```go
func Tags() CredentialbrokerCredentialProviderPoolTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList">CredentialbrokerCredentialProviderPoolTagsList</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `EncryptionConfigurationInput`<sup>Optional</sup> <a name="EncryptionConfigurationInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.encryptionConfigurationInput"></a>

```go
func EncryptionConfigurationInput() interface{}
```

- *Type:* interface{}

---

##### `IdentityCenterConfigurationInput`<sup>Optional</sup> <a name="IdentityCenterConfigurationInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.identityCenterConfigurationInput"></a>

```go
func IdentityCenterConfigurationInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPool.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### CredentialbrokerCredentialProviderPoolConfig <a name="CredentialbrokerCredentialProviderPoolConfig" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

&credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPoolConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
	EncryptionConfiguration: github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration,
	IdentityCenterConfiguration: github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration,
	Tags: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name">Name</a></code> | <code>*string</code> | The name of a credential provider pool. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration">EncryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration \| CredentialbrokerCredentialProviderPool#encryption_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration">IdentityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration \| CredentialbrokerCredentialProviderPool#identity_center_configuration}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags">Tags</a></code> | <code>interface{}</code> | An array of key-value pairs to apply to this resource. You can specify up to 50 tags. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of a credential provider pool.

Must be unique among the pools that currently exist in
your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
pool's name becomes available for reuse.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#name | CredentialbrokerCredentialProviderPool#name}

---

##### `EncryptionConfiguration`<sup>Optional</sup> <a name="EncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.encryptionConfiguration"></a>

```go
EncryptionConfiguration CredentialbrokerCredentialProviderPoolEncryptionConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration">CredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration | CredentialbrokerCredentialProviderPool#encryption_configuration}.

---

##### `IdentityCenterConfiguration`<sup>Optional</sup> <a name="IdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.identityCenterConfiguration"></a>

```go
IdentityCenterConfiguration CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration | CredentialbrokerCredentialProviderPool#identity_center_configuration}.

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolConfig.property.tags"></a>

```go
Tags interface{}
```

- *Type:* interface{}

An array of key-value pairs to apply to this resource. You can specify up to 50 tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#tags | CredentialbrokerCredentialProviderPool#tags}

---

### CredentialbrokerCredentialProviderPoolEncryptionConfiguration <a name="CredentialbrokerCredentialProviderPoolEncryptionConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

&credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration {
	CustomerManaged: github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged,
	ServiceManaged: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged">CustomerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed \| CredentialbrokerCredentialProviderPool#customer_managed}. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged">ServiceManaged</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed \| CredentialbrokerCredentialProviderPool#service_managed}. |

---

##### `CustomerManaged`<sup>Optional</sup> <a name="CustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.customerManaged"></a>

```go
CustomerManaged CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed | CredentialbrokerCredentialProviderPool#customer_managed}.

---

##### `ServiceManaged`<sup>Optional</sup> <a name="ServiceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfiguration.property.serviceManaged"></a>

```go
ServiceManaged *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed | CredentialbrokerCredentialProviderPool#service_managed}.

---

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

&credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged {
	KmsKeyIdentifier: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier">KmsKeyIdentifier</a></code> | <code>*string</code> | The ARN of the customer managed AWS KMS key. |

---

##### `KmsKeyIdentifier`<sup>Optional</sup> <a name="KmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.property.kmsKeyIdentifier"></a>

```go
KmsKeyIdentifier *string
```

- *Type:* *string

The ARN of the customer managed AWS KMS key.

A key ID, alias name or alias ARN is not accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#kms_key_identifier | CredentialbrokerCredentialProviderPool#kms_key_identifier}

---

### CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

&credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration {
	IdcInstanceArn: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn">IdcInstanceArn</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn \| CredentialbrokerCredentialProviderPool#idc_instance_arn}. |

---

##### `IdcInstanceArn`<sup>Optional</sup> <a name="IdcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.property.idcInstanceArn"></a>

```go
IdcInstanceArn *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn | CredentialbrokerCredentialProviderPool#idc_instance_arn}.

---

### CredentialbrokerCredentialProviderPoolTags <a name="CredentialbrokerCredentialProviderPoolTags" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

&credentialbrokercredentialproviderpool.CredentialbrokerCredentialProviderPoolTags {
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key">Key</a></code> | <code>*string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value">Value</a></code> | <code>*string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#key | CredentialbrokerCredentialProviderPool#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#value | CredentialbrokerCredentialProviderPool#value}

---

## Classes <a name="Classes" id="Classes"></a>

### CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.NewCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier">ResetKmsKeyIdentifier</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKmsKeyIdentifier` <a name="ResetKmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resetKmsKeyIdentifier"></a>

```go
func ResetKmsKeyIdentifier()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput">KmsKeyIdentifierInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier">KmsKeyIdentifier</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KmsKeyIdentifierInput`<sup>Optional</sup> <a name="KmsKeyIdentifierInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifierInput"></a>

```go
func KmsKeyIdentifierInput() *string
```

- *Type:* *string

---

##### `KmsKeyIdentifier`<sup>Required</sup> <a name="KmsKeyIdentifier" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier"></a>

```go
func KmsKeyIdentifier() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.NewCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged">PutCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged">ResetCustomerManaged</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged">ResetServiceManaged</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCustomerManaged` <a name="PutCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged"></a>

```go
func PutCustomerManaged(value CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.putCustomerManaged.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---

##### `ResetCustomerManaged` <a name="ResetCustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetCustomerManaged"></a>

```go
func ResetCustomerManaged()
```

##### `ResetServiceManaged` <a name="ResetServiceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resetServiceManaged"></a>

```go
func ResetServiceManaged()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged">CustomerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput">CustomerManagedInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput">ServiceManagedInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged">ServiceManaged</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CustomerManaged`<sup>Required</sup> <a name="CustomerManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged"></a>

```go
func CustomerManaged() CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">CredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a>

---

##### `CustomerManagedInput`<sup>Optional</sup> <a name="CustomerManagedInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManagedInput"></a>

```go
func CustomerManagedInput() interface{}
```

- *Type:* interface{}

---

##### `ServiceManagedInput`<sup>Optional</sup> <a name="ServiceManagedInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManagedInput"></a>

```go
func ServiceManagedInput() *string
```

- *Type:* *string

---

##### `ServiceManaged`<sup>Required</sup> <a name="ServiceManaged" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged"></a>

```go
func ServiceManaged() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference <a name="CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.NewCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn">ResetIdcInstanceArn</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIdcInstanceArn` <a name="ResetIdcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resetIdcInstanceArn"></a>

```go
func ResetIdcInstanceArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput">IdcInstanceArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn">IdcInstanceArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IdcInstanceArnInput`<sup>Optional</sup> <a name="IdcInstanceArnInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArnInput"></a>

```go
func IdcInstanceArnInput() *string
```

- *Type:* *string

---

##### `IdcInstanceArn`<sup>Required</sup> <a name="IdcInstanceArn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn"></a>

```go
func IdcInstanceArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CredentialbrokerCredentialProviderPoolTagsList <a name="CredentialbrokerCredentialProviderPoolTagsList" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.NewCredentialbrokerCredentialProviderPoolTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) CredentialbrokerCredentialProviderPoolTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get"></a>

```go
func Get(index *f64) CredentialbrokerCredentialProviderPoolTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### CredentialbrokerCredentialProviderPoolTagsOutputReference <a name="CredentialbrokerCredentialProviderPoolTagsOutputReference" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/credentialbrokercredentialproviderpool"

credentialbrokercredentialproviderpool.NewCredentialbrokerCredentialProviderPoolTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) CredentialbrokerCredentialProviderPoolTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.credentialbrokerCredentialProviderPool.CredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



