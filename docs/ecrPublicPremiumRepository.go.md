# `ecrPublicPremiumRepository` Submodule <a name="`ecrPublicPremiumRepository` Submodule" id="@cdktn/provider-awscc.ecrPublicPremiumRepository"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EcrPublicPremiumRepository <a name="EcrPublicPremiumRepository" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository | awscc_ecr_public_premium_repository}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

ecrpublicpremiumrepository.NewEcrPublicPremiumRepository(scope Construct, id *string, config EcrPublicPremiumRepositoryConfig) EcrPublicPremiumRepository
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig">EcrPublicPremiumRepositoryConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig">EcrPublicPremiumRepositoryConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData">PutRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData">ResetRepositoryCatalogData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText">ResetRepositoryPolicyText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState">ResetState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutRepositoryCatalogData` <a name="PutRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData"></a>

```go
func PutRepositoryCatalogData(value EcrPublicPremiumRepositoryRepositoryCatalogData)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putRepositoryCatalogData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags"></a>

```go
func PutTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.putTags.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetRepositoryCatalogData` <a name="ResetRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryCatalogData"></a>

```go
func ResetRepositoryCatalogData()
```

##### `ResetRepositoryPolicyText` <a name="ResetRepositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetRepositoryPolicyText"></a>

```go
func ResetRepositoryPolicyText()
```

##### `ResetState` <a name="ResetState" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetState"></a>

```go
func ResetState()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.resetTags"></a>

```go
func ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

ecrpublicpremiumrepository.EcrPublicPremiumRepository_IsConstruct(x interface{}) *bool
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

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

ecrpublicpremiumrepository.EcrPublicPremiumRepository_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

ecrpublicpremiumrepository.EcrPublicPremiumRepository_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

ecrpublicpremiumrepository.EcrPublicPremiumRepository_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a EcrPublicPremiumRepository resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the EcrPublicPremiumRepository to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing EcrPublicPremiumRepository that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the EcrPublicPremiumRepository to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData">RepositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri">RepositoryUri</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput">MarketplaceProductsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput">RepositoryCatalogDataInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput">RepositoryNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput">RepositoryPolicyTextInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput">StateInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput">TagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts">MarketplaceProducts</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName">RepositoryName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText">RepositoryPolicyText</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state">State</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `RepositoryCatalogData`<sup>Required</sup> <a name="RepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogData"></a>

```go
func RepositoryCatalogData() EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference">EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference</a>

---

##### `RepositoryUri`<sup>Required</sup> <a name="RepositoryUri" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryUri"></a>

```go
func RepositoryUri() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tags"></a>

```go
func Tags() EcrPublicPremiumRepositoryTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList">EcrPublicPremiumRepositoryTagsList</a>

---

##### `MarketplaceProductsInput`<sup>Optional</sup> <a name="MarketplaceProductsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProductsInput"></a>

```go
func MarketplaceProductsInput() *[]*string
```

- *Type:* *[]*string

---

##### `RepositoryCatalogDataInput`<sup>Optional</sup> <a name="RepositoryCatalogDataInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryCatalogDataInput"></a>

```go
func RepositoryCatalogDataInput() interface{}
```

- *Type:* interface{}

---

##### `RepositoryNameInput`<sup>Optional</sup> <a name="RepositoryNameInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryNameInput"></a>

```go
func RepositoryNameInput() *string
```

- *Type:* *string

---

##### `RepositoryPolicyTextInput`<sup>Optional</sup> <a name="RepositoryPolicyTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyTextInput"></a>

```go
func RepositoryPolicyTextInput() *string
```

- *Type:* *string

---

##### `StateInput`<sup>Optional</sup> <a name="StateInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.stateInput"></a>

```go
func StateInput() *string
```

- *Type:* *string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tagsInput"></a>

```go
func TagsInput() interface{}
```

- *Type:* interface{}

---

##### `MarketplaceProducts`<sup>Required</sup> <a name="MarketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.marketplaceProducts"></a>

```go
func MarketplaceProducts() *[]*string
```

- *Type:* *[]*string

---

##### `RepositoryName`<sup>Required</sup> <a name="RepositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryName"></a>

```go
func RepositoryName() *string
```

- *Type:* *string

---

##### `RepositoryPolicyText`<sup>Required</sup> <a name="RepositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.repositoryPolicyText"></a>

```go
func RepositoryPolicyText() *string
```

- *Type:* *string

---

##### `State`<sup>Required</sup> <a name="State" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.state"></a>

```go
func State() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepository.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### EcrPublicPremiumRepositoryConfig <a name="EcrPublicPremiumRepositoryConfig" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

&ecrpublicpremiumrepository.EcrPublicPremiumRepositoryConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	MarketplaceProducts: *[]*string,
	RepositoryName: *string,
	RepositoryCatalogData: github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData,
	RepositoryPolicyText: *string,
	State: *string,
	Tags: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts">MarketplaceProducts</a></code> | <code>*[]*string</code> | The IDs of the AWS Marketplace products that grant access to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName">RepositoryName</a></code> | <code>*string</code> | The name to use for the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData">RepositoryCatalogData</a></code> | <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a></code> | The details about the premium repository that are displayed in the Amazon ECR Public Gallery. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText">RepositoryPolicyText</a></code> | <code>*string</code> | The JSON repository policy text to apply to the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state">State</a></code> | <code>*string</code> | The state of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags">Tags</a></code> | <code>interface{}</code> | An array of key-value pairs to apply to this resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `MarketplaceProducts`<sup>Required</sup> <a name="MarketplaceProducts" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.marketplaceProducts"></a>

```go
MarketplaceProducts *[]*string
```

- *Type:* *[]*string

The IDs of the AWS Marketplace products that grant access to the premium repository.

Buyers entitled to any of these products can pull from the repository. You must own each product as an AWS Marketplace seller.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#marketplace_products | EcrPublicPremiumRepository#marketplace_products}

---

##### `RepositoryName`<sup>Required</sup> <a name="RepositoryName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryName"></a>

```go
RepositoryName *string
```

- *Type:* *string

The name to use for the premium repository.

The repository name may be specified on its own (such as nginx-web-app) or it can be prepended with a namespace to group the repository into a category (such as project-a/nginx-web-app). You can't change the name after the repository is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_name | EcrPublicPremiumRepository#repository_name}

---

##### `RepositoryCatalogData`<sup>Optional</sup> <a name="RepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryCatalogData"></a>

```go
RepositoryCatalogData EcrPublicPremiumRepositoryRepositoryCatalogData
```

- *Type:* <a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData">EcrPublicPremiumRepositoryRepositoryCatalogData</a>

The details about the premium repository that are displayed in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_catalog_data | EcrPublicPremiumRepository#repository_catalog_data}

---

##### `RepositoryPolicyText`<sup>Optional</sup> <a name="RepositoryPolicyText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.repositoryPolicyText"></a>

```go
RepositoryPolicyText *string
```

- *Type:* *string

The JSON repository policy text to apply to the premium repository.

The policy controls access for the publisher's principals. It doesn't control which buyers can pull images; their AWS Marketplace entitlements do. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policy-examples.html in the Amazon ECR Public User Guide.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_policy_text | EcrPublicPremiumRepository#repository_policy_text}

---

##### `State`<sup>Optional</sup> <a name="State" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.state"></a>

```go
State *string
```

- *Type:* *string

The state of the premium repository.

In DRAFT, only the publisher can access the repository. In AVAILABLE, entitled buyers can pull from the repository and it can appear in the Amazon ECR Public Gallery. In HIDDEN, entitled buyers can still pull but the repository doesn't appear in the Gallery. You can create a repository in DRAFT or AVAILABLE, but not HIDDEN. If you don't specify a state, the repository is created in DRAFT. You can change DRAFT to AVAILABLE, and AVAILABLE to or from HIDDEN. You can't change the state back to DRAFT.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#state | EcrPublicPremiumRepository#state}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryConfig.property.tags"></a>

```go
Tags interface{}
```

- *Type:* interface{}

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#tags | EcrPublicPremiumRepository#tags}

---

### EcrPublicPremiumRepositoryRepositoryCatalogData <a name="EcrPublicPremiumRepositoryRepositoryCatalogData" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

&ecrpublicpremiumrepository.EcrPublicPremiumRepositoryRepositoryCatalogData {
	AboutText: *string,
	Architectures: *[]*string,
	Categories: *[]*string,
	OperatingSystems: *[]*string,
	RepositoryDescription: *string,
	UsageText: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText">AboutText</a></code> | <code>*string</code> | Provide a detailed description of the repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures">Architectures</a></code> | <code>*[]*string</code> | Select the system architectures that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories">Categories</a></code> | <code>*[]*string</code> | Select up to three categories that describe the images in your repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems">OperatingSystems</a></code> | <code>*[]*string</code> | Select the operating systems that the images in your repository are compatible with. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription">RepositoryDescription</a></code> | <code>*string</code> | The description of the premium repository. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText">UsageText</a></code> | <code>*string</code> | Provide detailed information about how to use the images in the repository. |

---

##### `AboutText`<sup>Optional</sup> <a name="AboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.aboutText"></a>

```go
AboutText *string
```

- *Type:* *string

Provide a detailed description of the repository.

Identify what is included in the repository, any licensing details, or other relevant information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#about_text | EcrPublicPremiumRepository#about_text}

---

##### `Architectures`<sup>Optional</sup> <a name="Architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.architectures"></a>

```go
Architectures *[]*string
```

- *Type:* *[]*string

Select the system architectures that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#architectures | EcrPublicPremiumRepository#architectures}

---

##### `Categories`<sup>Optional</sup> <a name="Categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.categories"></a>

```go
Categories *[]*string
```

- *Type:* *[]*string

Select up to three categories that describe the images in your repository.

Categories help buyers find the repository in the Amazon ECR Public Gallery.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#categories | EcrPublicPremiumRepository#categories}

---

##### `OperatingSystems`<sup>Optional</sup> <a name="OperatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.operatingSystems"></a>

```go
OperatingSystems *[]*string
```

- *Type:* *[]*string

Select the operating systems that the images in your repository are compatible with.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#operating_systems | EcrPublicPremiumRepository#operating_systems}

---

##### `RepositoryDescription`<sup>Optional</sup> <a name="RepositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.repositoryDescription"></a>

```go
RepositoryDescription *string
```

- *Type:* *string

The description of the premium repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_description | EcrPublicPremiumRepository#repository_description}

---

##### `UsageText`<sup>Optional</sup> <a name="UsageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogData.property.usageText"></a>

```go
UsageText *string
```

- *Type:* *string

Provide detailed information about how to use the images in the repository.

This provides context, support information, and additional usage details for users of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#usage_text | EcrPublicPremiumRepository#usage_text}

---

### EcrPublicPremiumRepositoryTags <a name="EcrPublicPremiumRepositoryTags" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

&ecrpublicpremiumrepository.EcrPublicPremiumRepositoryTags {
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key">Key</a></code> | <code>*string</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value">Value</a></code> | <code>*string</code> | The value for the tag. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

The key name of the tag.

You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#key | EcrPublicPremiumRepository#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

The value for the tag.

You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/ecr_public_premium_repository#value | EcrPublicPremiumRepository#value}

---

## Classes <a name="Classes" id="Classes"></a>

### EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference <a name="EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

ecrpublicpremiumrepository.NewEcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText">ResetAboutText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures">ResetArchitectures</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories">ResetCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems">ResetOperatingSystems</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription">ResetRepositoryDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText">ResetUsageText</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAboutText` <a name="ResetAboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetAboutText"></a>

```go
func ResetAboutText()
```

##### `ResetArchitectures` <a name="ResetArchitectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetArchitectures"></a>

```go
func ResetArchitectures()
```

##### `ResetCategories` <a name="ResetCategories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetCategories"></a>

```go
func ResetCategories()
```

##### `ResetOperatingSystems` <a name="ResetOperatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetOperatingSystems"></a>

```go
func ResetOperatingSystems()
```

##### `ResetRepositoryDescription` <a name="ResetRepositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetRepositoryDescription"></a>

```go
func ResetRepositoryDescription()
```

##### `ResetUsageText` <a name="ResetUsageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.resetUsageText"></a>

```go
func ResetUsageText()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput">AboutTextInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput">ArchitecturesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput">CategoriesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput">OperatingSystemsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput">RepositoryDescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput">UsageTextInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText">AboutText</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures">Architectures</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories">Categories</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems">OperatingSystems</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription">RepositoryDescription</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText">UsageText</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AboutTextInput`<sup>Optional</sup> <a name="AboutTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutTextInput"></a>

```go
func AboutTextInput() *string
```

- *Type:* *string

---

##### `ArchitecturesInput`<sup>Optional</sup> <a name="ArchitecturesInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architecturesInput"></a>

```go
func ArchitecturesInput() *[]*string
```

- *Type:* *[]*string

---

##### `CategoriesInput`<sup>Optional</sup> <a name="CategoriesInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categoriesInput"></a>

```go
func CategoriesInput() *[]*string
```

- *Type:* *[]*string

---

##### `OperatingSystemsInput`<sup>Optional</sup> <a name="OperatingSystemsInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystemsInput"></a>

```go
func OperatingSystemsInput() *[]*string
```

- *Type:* *[]*string

---

##### `RepositoryDescriptionInput`<sup>Optional</sup> <a name="RepositoryDescriptionInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescriptionInput"></a>

```go
func RepositoryDescriptionInput() *string
```

- *Type:* *string

---

##### `UsageTextInput`<sup>Optional</sup> <a name="UsageTextInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageTextInput"></a>

```go
func UsageTextInput() *string
```

- *Type:* *string

---

##### `AboutText`<sup>Required</sup> <a name="AboutText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.aboutText"></a>

```go
func AboutText() *string
```

- *Type:* *string

---

##### `Architectures`<sup>Required</sup> <a name="Architectures" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.architectures"></a>

```go
func Architectures() *[]*string
```

- *Type:* *[]*string

---

##### `Categories`<sup>Required</sup> <a name="Categories" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.categories"></a>

```go
func Categories() *[]*string
```

- *Type:* *[]*string

---

##### `OperatingSystems`<sup>Required</sup> <a name="OperatingSystems" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.operatingSystems"></a>

```go
func OperatingSystems() *[]*string
```

- *Type:* *[]*string

---

##### `RepositoryDescription`<sup>Required</sup> <a name="RepositoryDescription" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.repositoryDescription"></a>

```go
func RepositoryDescription() *string
```

- *Type:* *string

---

##### `UsageText`<sup>Required</sup> <a name="UsageText" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.usageText"></a>

```go
func UsageText() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryRepositoryCatalogDataOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EcrPublicPremiumRepositoryTagsList <a name="EcrPublicPremiumRepositoryTagsList" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

ecrpublicpremiumrepository.NewEcrPublicPremiumRepositoryTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) EcrPublicPremiumRepositoryTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get"></a>

```go
func Get(index *f64) EcrPublicPremiumRepositoryTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EcrPublicPremiumRepositoryTagsOutputReference <a name="EcrPublicPremiumRepositoryTagsOutputReference" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/ecr/v3/ecrpublicpremiumrepository"

ecrpublicpremiumrepository.NewEcrPublicPremiumRepositoryTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) EcrPublicPremiumRepositoryTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.ecrPublicPremiumRepository.EcrPublicPremiumRepositoryTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



