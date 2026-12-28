# `securityhubInsight` Submodule <a name="`securityhubInsight` Submodule" id="@cdktn/provider-awscc.securityhubInsight"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityhubInsight <a name="SecurityhubInsight" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight | awscc_securityhub_insight}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsight(scope Construct, id *string, config SecurityhubInsightConfig) SecurityhubInsight
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig">SecurityhubInsightConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig">SecurityhubInsightConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters">PutFilters</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutFilters` <a name="PutFilters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters"></a>

```go
func PutFilters(value SecurityhubInsightFilters)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.SecurityhubInsight_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.SecurityhubInsight_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.SecurityhubInsight_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.SecurityhubInsight_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the SecurityhubInsight to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing SecurityhubInsight that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the SecurityhubInsight to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filters">Filters</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.insightArn">InsightArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filtersInput">FiltersInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput">GroupByAttributeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttribute">GroupByAttribute</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Filters`<sup>Required</sup> <a name="Filters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filters"></a>

```go
func Filters() SecurityhubInsightFiltersOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `InsightArn`<sup>Required</sup> <a name="InsightArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.insightArn"></a>

```go
func InsightArn() *string
```

- *Type:* *string

---

##### `FiltersInput`<sup>Optional</sup> <a name="FiltersInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filtersInput"></a>

```go
func FiltersInput() interface{}
```

- *Type:* interface{}

---

##### `GroupByAttributeInput`<sup>Optional</sup> <a name="GroupByAttributeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput"></a>

```go
func GroupByAttributeInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `GroupByAttribute`<sup>Required</sup> <a name="GroupByAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttribute"></a>

```go
func GroupByAttribute() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityhubInsightConfig <a name="SecurityhubInsightConfig" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Filters: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFilters,
	GroupByAttribute: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.filters">Filters</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | One or more attributes used to filter the findings included in the insight. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute">GroupByAttribute</a></code> | <code>*string</code> | The grouping attribute for the insight's findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.name">Name</a></code> | <code>*string</code> | The name of a Security Hub insight. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Filters`<sup>Required</sup> <a name="Filters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.filters"></a>

```go
Filters SecurityhubInsightFilters
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

One or more attributes used to filter the findings included in the insight.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#filters | SecurityhubInsight#filters}

---

##### `GroupByAttribute`<sup>Required</sup> <a name="GroupByAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute"></a>

```go
GroupByAttribute *string
```

- *Type:* *string

The grouping attribute for the insight's findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#group_by_attribute | SecurityhubInsight#group_by_attribute}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of a Security Hub insight.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#name | SecurityhubInsight#name}

---

### SecurityhubInsightFilters <a name="SecurityhubInsightFilters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFilters {
	AwsAccountId: interface{},
	AwsAccountName: interface{},
	CompanyName: interface{},
	ComplianceAssociatedStandardsId: interface{},
	ComplianceSecurityControlId: interface{},
	ComplianceSecurityControlParametersName: interface{},
	ComplianceSecurityControlParametersValue: interface{},
	ComplianceStatus: interface{},
	Confidence: interface{},
	CreatedAt: interface{},
	Criticality: interface{},
	Description: interface{},
	FindingProviderFieldsConfidence: interface{},
	FindingProviderFieldsCriticality: interface{},
	FindingProviderFieldsRelatedFindingsId: interface{},
	FindingProviderFieldsRelatedFindingsProductArn: interface{},
	FindingProviderFieldsSeverityLabel: interface{},
	FindingProviderFieldsSeverityOriginal: interface{},
	FindingProviderFieldsTypes: interface{},
	FirstObservedAt: interface{},
	GeneratorId: interface{},
	Id: interface{},
	Keyword: interface{},
	LastObservedAt: interface{},
	MalwareName: interface{},
	MalwarePath: interface{},
	MalwareState: interface{},
	MalwareType: interface{},
	NetworkDestinationDomain: interface{},
	NetworkDestinationIpV4: interface{},
	NetworkDestinationIpV6: interface{},
	NetworkDestinationPort: interface{},
	NetworkDirection: interface{},
	NetworkProtocol: interface{},
	NetworkSourceDomain: interface{},
	NetworkSourceIpV4: interface{},
	NetworkSourceIpV6: interface{},
	NetworkSourceMac: interface{},
	NetworkSourcePort: interface{},
	NoteText: interface{},
	NoteUpdatedAt: interface{},
	NoteUpdatedBy: interface{},
	ProcessLaunchedAt: interface{},
	ProcessName: interface{},
	ProcessParentPid: interface{},
	ProcessPath: interface{},
	ProcessPid: interface{},
	ProcessTerminatedAt: interface{},
	ProductArn: interface{},
	ProductFields: interface{},
	ProductName: interface{},
	RecommendationText: interface{},
	RecordState: interface{},
	Region: interface{},
	RelatedFindingsId: interface{},
	RelatedFindingsProductArn: interface{},
	ResourceApplicationArn: interface{},
	ResourceApplicationName: interface{},
	ResourceAwsEc2InstanceIamInstanceProfileArn: interface{},
	ResourceAwsEc2InstanceImageId: interface{},
	ResourceAwsEc2InstanceIpV4Addresses: interface{},
	ResourceAwsEc2InstanceIpV6Addresses: interface{},
	ResourceAwsEc2InstanceKeyName: interface{},
	ResourceAwsEc2InstanceLaunchedAt: interface{},
	ResourceAwsEc2InstanceSubnetId: interface{},
	ResourceAwsEc2InstanceType: interface{},
	ResourceAwsEc2InstanceVpcId: interface{},
	ResourceAwsIamAccessKeyCreatedAt: interface{},
	ResourceAwsIamAccessKeyPrincipalName: interface{},
	ResourceAwsIamAccessKeyStatus: interface{},
	ResourceAwsIamAccessKeyUserName: interface{},
	ResourceAwsIamUserUserName: interface{},
	ResourceAwsS3BucketOwnerId: interface{},
	ResourceAwsS3BucketOwnerName: interface{},
	ResourceContainerImageId: interface{},
	ResourceContainerImageName: interface{},
	ResourceContainerLaunchedAt: interface{},
	ResourceContainerName: interface{},
	ResourceDetailsOther: interface{},
	ResourceId: interface{},
	ResourcePartition: interface{},
	ResourceRegion: interface{},
	ResourceTags: interface{},
	ResourceType: interface{},
	Sample: interface{},
	SeverityLabel: interface{},
	SeverityNormalized: interface{},
	SeverityProduct: interface{},
	SourceUrl: interface{},
	ThreatIntelIndicatorCategory: interface{},
	ThreatIntelIndicatorLastObservedAt: interface{},
	ThreatIntelIndicatorSource: interface{},
	ThreatIntelIndicatorSourceUrl: interface{},
	ThreatIntelIndicatorType: interface{},
	ThreatIntelIndicatorValue: interface{},
	Title: interface{},
	Type: interface{},
	UpdatedAt: interface{},
	UserDefinedFields: interface{},
	VerificationState: interface{},
	VulnerabilitiesExploitAvailable: interface{},
	VulnerabilitiesFixAvailable: interface{},
	WorkflowState: interface{},
	WorkflowStatus: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId">AwsAccountId</a></code> | <code>interface{}</code> | The AWS account ID in which a finding is generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName">AwsAccountName</a></code> | <code>interface{}</code> | The name of the AWS account in which a finding is generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.companyName">CompanyName</a></code> | <code>interface{}</code> | The name of the findings provider (company) that owns the solution (product) that generates findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId">ComplianceAssociatedStandardsId</a></code> | <code>interface{}</code> | The unique identifier of a standard in which a control is enabled. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId">ComplianceSecurityControlId</a></code> | <code>interface{}</code> | The unique identifier of a control across standards. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName">ComplianceSecurityControlParametersName</a></code> | <code>interface{}</code> | The name of a security control parameter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue">ComplianceSecurityControlParametersValue</a></code> | <code>interface{}</code> | The current value of a security control parameter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus">ComplianceStatus</a></code> | <code>interface{}</code> | Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.confidence">Confidence</a></code> | <code>interface{}</code> | A finding's confidence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.createdAt">CreatedAt</a></code> | <code>interface{}</code> | An ISO8601-formatted timestamp that indicates when the security findings provider captured the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.criticality">Criticality</a></code> | <code>interface{}</code> | The level of importance assigned to the resources associated with the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.description">Description</a></code> | <code>interface{}</code> | A finding's description. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence">FindingProviderFieldsConfidence</a></code> | <code>interface{}</code> | The finding provider value for the finding confidence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality">FindingProviderFieldsCriticality</a></code> | <code>interface{}</code> | The finding provider value for the level of importance assigned to the resources associated with the findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId">FindingProviderFieldsRelatedFindingsId</a></code> | <code>interface{}</code> | The finding identifier of a related finding that is identified by the finding provider. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn">FindingProviderFieldsRelatedFindingsProductArn</a></code> | <code>interface{}</code> | The ARN of the solution that generated a related finding that is identified by the finding provider. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel">FindingProviderFieldsSeverityLabel</a></code> | <code>interface{}</code> | The finding provider value for the severity label. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal">FindingProviderFieldsSeverityOriginal</a></code> | <code>interface{}</code> | The finding provider's original value for the severity. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes">FindingProviderFieldsTypes</a></code> | <code>interface{}</code> | One or more finding types that the finding provider assigned to the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt">FirstObservedAt</a></code> | <code>interface{}</code> | An ISO8601-formatted timestamp that indicates when the security findings provider first observed the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.generatorId">GeneratorId</a></code> | <code>interface{}</code> | The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.id">Id</a></code> | <code>interface{}</code> | The security findings provider-specific identifier for a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.keyword">Keyword</a></code> | <code>interface{}</code> | A keyword for a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt">LastObservedAt</a></code> | <code>interface{}</code> | An ISO8601-formatted timestamp that indicates when the security findings provider most recently observed the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareName">MalwareName</a></code> | <code>interface{}</code> | The name of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwarePath">MalwarePath</a></code> | <code>interface{}</code> | The filesystem path of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareState">MalwareState</a></code> | <code>interface{}</code> | The state of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareType">MalwareType</a></code> | <code>interface{}</code> | The type of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain">NetworkDestinationDomain</a></code> | <code>interface{}</code> | The destination domain of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV4">NetworkDestinationIpV4</a></code> | <code>interface{}</code> | The destination IPv4 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV6">NetworkDestinationIpV6</a></code> | <code>interface{}</code> | The destination IPv6 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort">NetworkDestinationPort</a></code> | <code>interface{}</code> | The destination port of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDirection">NetworkDirection</a></code> | <code>interface{}</code> | Indicates the direction of network traffic associated with a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol">NetworkProtocol</a></code> | <code>interface{}</code> | The protocol of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain">NetworkSourceDomain</a></code> | <code>interface{}</code> | The source domain of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV4">NetworkSourceIpV4</a></code> | <code>interface{}</code> | The source IPv4 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV6">NetworkSourceIpV6</a></code> | <code>interface{}</code> | The source IPv6 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac">NetworkSourceMac</a></code> | <code>interface{}</code> | The source media access control (MAC) address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort">NetworkSourcePort</a></code> | <code>interface{}</code> | The source port of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteText">NoteText</a></code> | <code>interface{}</code> | The text of a note. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt">NoteUpdatedAt</a></code> | <code>interface{}</code> | The timestamp of when the note was updated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy">NoteUpdatedBy</a></code> | <code>interface{}</code> | The principal that created a note. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt">ProcessLaunchedAt</a></code> | <code>interface{}</code> | A timestamp that identifies when the process was launched. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processName">ProcessName</a></code> | <code>interface{}</code> | The name of the process. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processParentPid">ProcessParentPid</a></code> | <code>interface{}</code> | The parent process ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPath">ProcessPath</a></code> | <code>interface{}</code> | The path to the process executable. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPid">ProcessPid</a></code> | <code>interface{}</code> | The process ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt">ProcessTerminatedAt</a></code> | <code>interface{}</code> | A timestamp that identifies when the process was terminated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productArn">ProductArn</a></code> | <code>interface{}</code> | The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productFields">ProductFields</a></code> | <code>interface{}</code> | A data type where security findings providers can include additional solution-specific details that aren't part of the defined AwsSecurityFinding format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productName">ProductName</a></code> | <code>interface{}</code> | The name of the solution (product) that generates findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recommendationText">RecommendationText</a></code> | <code>interface{}</code> | The recommendation of what to do about the issue described in a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recordState">RecordState</a></code> | <code>interface{}</code> | The updated record state for the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.region">Region</a></code> | <code>interface{}</code> | The Region from which the finding was generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId">RelatedFindingsId</a></code> | <code>interface{}</code> | The solution-generated identifier for a related finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn">RelatedFindingsProductArn</a></code> | <code>interface{}</code> | The ARN of the solution that generated a related finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationArn">ResourceApplicationArn</a></code> | <code>interface{}</code> | The ARN of the application that is related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationName">ResourceApplicationName</a></code> | <code>interface{}</code> | The name of the application that is related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn">ResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code>interface{}</code> | The IAM profile ARN of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId">ResourceAwsEc2InstanceImageId</a></code> | <code>interface{}</code> | The Amazon Machine Image (AMI) ID of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV4Addresses">ResourceAwsEc2InstanceIpV4Addresses</a></code> | <code>interface{}</code> | The IPv4 addresses associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV6Addresses">ResourceAwsEc2InstanceIpV6Addresses</a></code> | <code>interface{}</code> | The IPv6 addresses associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName">ResourceAwsEc2InstanceKeyName</a></code> | <code>interface{}</code> | The key name associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt">ResourceAwsEc2InstanceLaunchedAt</a></code> | <code>interface{}</code> | The date and time the instance was launched. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId">ResourceAwsEc2InstanceSubnetId</a></code> | <code>interface{}</code> | The identifier of the subnet that the instance was launched in. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType">ResourceAwsEc2InstanceType</a></code> | <code>interface{}</code> | The instance type of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId">ResourceAwsEc2InstanceVpcId</a></code> | <code>interface{}</code> | The identifier of the VPC that the instance was launched in. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt">ResourceAwsIamAccessKeyCreatedAt</a></code> | <code>interface{}</code> | The creation date/time of the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyPrincipalName">ResourceAwsIamAccessKeyPrincipalName</a></code> | <code>interface{}</code> | The name of the principal that is associated with an IAM access key. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus">ResourceAwsIamAccessKeyStatus</a></code> | <code>interface{}</code> | The status of the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName">ResourceAwsIamAccessKeyUserName</a></code> | <code>interface{}</code> | The user associated with the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamUserUserName">ResourceAwsIamUserUserName</a></code> | <code>interface{}</code> | The name of an IAM user. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId">ResourceAwsS3BucketOwnerId</a></code> | <code>interface{}</code> | The canonical user ID of the owner of the S3 bucket. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName">ResourceAwsS3BucketOwnerName</a></code> | <code>interface{}</code> | The display name of the owner of the S3 bucket. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId">ResourceContainerImageId</a></code> | <code>interface{}</code> | The identifier of the image related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName">ResourceContainerImageName</a></code> | <code>interface{}</code> | The name of the image related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt">ResourceContainerLaunchedAt</a></code> | <code>interface{}</code> | A timestamp that identifies when the container was started. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName">ResourceContainerName</a></code> | <code>interface{}</code> | The name of the container related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther">ResourceDetailsOther</a></code> | <code>interface{}</code> | The details of a resource that doesn't have a specific subfield for the resource type defined. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceId">ResourceId</a></code> | <code>interface{}</code> | The canonical identifier for the given resource type. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition">ResourcePartition</a></code> | <code>interface{}</code> | The canonical AWS partition name that the Region is assigned to. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion">ResourceRegion</a></code> | <code>interface{}</code> | The canonical AWS external Region name where this resource is located. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceTags">ResourceTags</a></code> | <code>interface{}</code> | A list of AWS tags associated with a resource at the time the finding was processed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceType">ResourceType</a></code> | <code>interface{}</code> | Specifies the type of the resource that details are provided for. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sample">Sample</a></code> | <code>interface{}</code> | Indicates whether or not sample findings are included in the filter results. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityLabel">SeverityLabel</a></code> | <code>interface{}</code> | The label of a finding's severity. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityNormalized">SeverityNormalized</a></code> | <code>interface{}</code> | The normalized severity of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityProduct">SeverityProduct</a></code> | <code>interface{}</code> | The native severity as defined by the security findings provider's solution that generated the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl">SourceUrl</a></code> | <code>interface{}</code> | A URL that links to a page about the current finding in the security findings provider's solution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory">ThreatIntelIndicatorCategory</a></code> | <code>interface{}</code> | The category of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt">ThreatIntelIndicatorLastObservedAt</a></code> | <code>interface{}</code> | A timestamp that identifies the last observation of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource">ThreatIntelIndicatorSource</a></code> | <code>interface{}</code> | The source of the threat intelligence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl">ThreatIntelIndicatorSourceUrl</a></code> | <code>interface{}</code> | The URL for more details from the source of the threat intelligence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType">ThreatIntelIndicatorType</a></code> | <code>interface{}</code> | The type of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue">ThreatIntelIndicatorValue</a></code> | <code>interface{}</code> | The value of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.title">Title</a></code> | <code>interface{}</code> | A finding's title. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.type">Type</a></code> | <code>interface{}</code> | A finding type in the format of namespace/category/classifier that classifies a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.updatedAt">UpdatedAt</a></code> | <code>interface{}</code> | An ISO8601-formatted timestamp that indicates when the security findings provider last updated the finding record. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.userDefinedFields">UserDefinedFields</a></code> | <code>interface{}</code> | A list of name/value string pairs associated with the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.verificationState">VerificationState</a></code> | <code>interface{}</code> | The veracity of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesExploitAvailable">VulnerabilitiesExploitAvailable</a></code> | <code>interface{}</code> | Indicates whether a software vulnerability in your environment has a known exploit. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesFixAvailable">VulnerabilitiesFixAvailable</a></code> | <code>interface{}</code> | Indicates whether a vulnerability is fixed in a newer version of the affected software packages. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowState">WorkflowState</a></code> | <code>interface{}</code> | The workflow state of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus">WorkflowStatus</a></code> | <code>interface{}</code> | The status of the investigation into a finding. |

---

##### `AwsAccountId`<sup>Optional</sup> <a name="AwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId"></a>

```go
AwsAccountId interface{}
```

- *Type:* interface{}

The AWS account ID in which a finding is generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#aws_account_id | SecurityhubInsight#aws_account_id}

---

##### `AwsAccountName`<sup>Optional</sup> <a name="AwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName"></a>

```go
AwsAccountName interface{}
```

- *Type:* interface{}

The name of the AWS account in which a finding is generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#aws_account_name | SecurityhubInsight#aws_account_name}

---

##### `CompanyName`<sup>Optional</sup> <a name="CompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.companyName"></a>

```go
CompanyName interface{}
```

- *Type:* interface{}

The name of the findings provider (company) that owns the solution (product) that generates findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#company_name | SecurityhubInsight#company_name}

---

##### `ComplianceAssociatedStandardsId`<sup>Optional</sup> <a name="ComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId"></a>

```go
ComplianceAssociatedStandardsId interface{}
```

- *Type:* interface{}

The unique identifier of a standard in which a control is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_associated_standards_id | SecurityhubInsight#compliance_associated_standards_id}

---

##### `ComplianceSecurityControlId`<sup>Optional</sup> <a name="ComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId"></a>

```go
ComplianceSecurityControlId interface{}
```

- *Type:* interface{}

The unique identifier of a control across standards.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_id | SecurityhubInsight#compliance_security_control_id}

---

##### `ComplianceSecurityControlParametersName`<sup>Optional</sup> <a name="ComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName"></a>

```go
ComplianceSecurityControlParametersName interface{}
```

- *Type:* interface{}

The name of a security control parameter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_parameters_name | SecurityhubInsight#compliance_security_control_parameters_name}

---

##### `ComplianceSecurityControlParametersValue`<sup>Optional</sup> <a name="ComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue"></a>

```go
ComplianceSecurityControlParametersValue interface{}
```

- *Type:* interface{}

The current value of a security control parameter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_parameters_value | SecurityhubInsight#compliance_security_control_parameters_value}

---

##### `ComplianceStatus`<sup>Optional</sup> <a name="ComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus"></a>

```go
ComplianceStatus interface{}
```

- *Type:* interface{}

Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_status | SecurityhubInsight#compliance_status}

---

##### `Confidence`<sup>Optional</sup> <a name="Confidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.confidence"></a>

```go
Confidence interface{}
```

- *Type:* interface{}

A finding's confidence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#confidence | SecurityhubInsight#confidence}

---

##### `CreatedAt`<sup>Optional</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.createdAt"></a>

```go
CreatedAt interface{}
```

- *Type:* interface{}

An ISO8601-formatted timestamp that indicates when the security findings provider captured the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#created_at | SecurityhubInsight#created_at}

---

##### `Criticality`<sup>Optional</sup> <a name="Criticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.criticality"></a>

```go
Criticality interface{}
```

- *Type:* interface{}

The level of importance assigned to the resources associated with the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#criticality | SecurityhubInsight#criticality}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.description"></a>

```go
Description interface{}
```

- *Type:* interface{}

A finding's description.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#description | SecurityhubInsight#description}

---

##### `FindingProviderFieldsConfidence`<sup>Optional</sup> <a name="FindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence"></a>

```go
FindingProviderFieldsConfidence interface{}
```

- *Type:* interface{}

The finding provider value for the finding confidence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_confidence | SecurityhubInsight#finding_provider_fields_confidence}

---

##### `FindingProviderFieldsCriticality`<sup>Optional</sup> <a name="FindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality"></a>

```go
FindingProviderFieldsCriticality interface{}
```

- *Type:* interface{}

The finding provider value for the level of importance assigned to the resources associated with the findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_criticality | SecurityhubInsight#finding_provider_fields_criticality}

---

##### `FindingProviderFieldsRelatedFindingsId`<sup>Optional</sup> <a name="FindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId"></a>

```go
FindingProviderFieldsRelatedFindingsId interface{}
```

- *Type:* interface{}

The finding identifier of a related finding that is identified by the finding provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_id | SecurityhubInsight#finding_provider_fields_related_findings_id}

---

##### `FindingProviderFieldsRelatedFindingsProductArn`<sup>Optional</sup> <a name="FindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```go
FindingProviderFieldsRelatedFindingsProductArn interface{}
```

- *Type:* interface{}

The ARN of the solution that generated a related finding that is identified by the finding provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_product_arn | SecurityhubInsight#finding_provider_fields_related_findings_product_arn}

---

##### `FindingProviderFieldsSeverityLabel`<sup>Optional</sup> <a name="FindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel"></a>

```go
FindingProviderFieldsSeverityLabel interface{}
```

- *Type:* interface{}

The finding provider value for the severity label.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_severity_label | SecurityhubInsight#finding_provider_fields_severity_label}

---

##### `FindingProviderFieldsSeverityOriginal`<sup>Optional</sup> <a name="FindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal"></a>

```go
FindingProviderFieldsSeverityOriginal interface{}
```

- *Type:* interface{}

The finding provider's original value for the severity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_severity_original | SecurityhubInsight#finding_provider_fields_severity_original}

---

##### `FindingProviderFieldsTypes`<sup>Optional</sup> <a name="FindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes"></a>

```go
FindingProviderFieldsTypes interface{}
```

- *Type:* interface{}

One or more finding types that the finding provider assigned to the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_types | SecurityhubInsight#finding_provider_fields_types}

---

##### `FirstObservedAt`<sup>Optional</sup> <a name="FirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt"></a>

```go
FirstObservedAt interface{}
```

- *Type:* interface{}

An ISO8601-formatted timestamp that indicates when the security findings provider first observed the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#first_observed_at | SecurityhubInsight#first_observed_at}

---

##### `GeneratorId`<sup>Optional</sup> <a name="GeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.generatorId"></a>

```go
GeneratorId interface{}
```

- *Type:* interface{}

The identifier for the solution-specific component (a discrete unit of logic) that generated a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#generator_id | SecurityhubInsight#generator_id}

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.id"></a>

```go
Id interface{}
```

- *Type:* interface{}

The security findings provider-specific identifier for a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `Keyword`<sup>Optional</sup> <a name="Keyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.keyword"></a>

```go
Keyword interface{}
```

- *Type:* interface{}

A keyword for a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#keyword | SecurityhubInsight#keyword}

---

##### `LastObservedAt`<sup>Optional</sup> <a name="LastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt"></a>

```go
LastObservedAt interface{}
```

- *Type:* interface{}

An ISO8601-formatted timestamp that indicates when the security findings provider most recently observed the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#last_observed_at | SecurityhubInsight#last_observed_at}

---

##### `MalwareName`<sup>Optional</sup> <a name="MalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareName"></a>

```go
MalwareName interface{}
```

- *Type:* interface{}

The name of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_name | SecurityhubInsight#malware_name}

---

##### `MalwarePath`<sup>Optional</sup> <a name="MalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwarePath"></a>

```go
MalwarePath interface{}
```

- *Type:* interface{}

The filesystem path of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_path | SecurityhubInsight#malware_path}

---

##### `MalwareState`<sup>Optional</sup> <a name="MalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareState"></a>

```go
MalwareState interface{}
```

- *Type:* interface{}

The state of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_state | SecurityhubInsight#malware_state}

---

##### `MalwareType`<sup>Optional</sup> <a name="MalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareType"></a>

```go
MalwareType interface{}
```

- *Type:* interface{}

The type of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_type | SecurityhubInsight#malware_type}

---

##### `NetworkDestinationDomain`<sup>Optional</sup> <a name="NetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain"></a>

```go
NetworkDestinationDomain interface{}
```

- *Type:* interface{}

The destination domain of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_domain | SecurityhubInsight#network_destination_domain}

---

##### `NetworkDestinationIpV4`<sup>Optional</sup> <a name="NetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV4"></a>

```go
NetworkDestinationIpV4 interface{}
```

- *Type:* interface{}

The destination IPv4 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_ip_v4 | SecurityhubInsight#network_destination_ip_v4}

---

##### `NetworkDestinationIpV6`<sup>Optional</sup> <a name="NetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV6"></a>

```go
NetworkDestinationIpV6 interface{}
```

- *Type:* interface{}

The destination IPv6 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_ip_v6 | SecurityhubInsight#network_destination_ip_v6}

---

##### `NetworkDestinationPort`<sup>Optional</sup> <a name="NetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort"></a>

```go
NetworkDestinationPort interface{}
```

- *Type:* interface{}

The destination port of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_port | SecurityhubInsight#network_destination_port}

---

##### `NetworkDirection`<sup>Optional</sup> <a name="NetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDirection"></a>

```go
NetworkDirection interface{}
```

- *Type:* interface{}

Indicates the direction of network traffic associated with a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_direction | SecurityhubInsight#network_direction}

---

##### `NetworkProtocol`<sup>Optional</sup> <a name="NetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol"></a>

```go
NetworkProtocol interface{}
```

- *Type:* interface{}

The protocol of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_protocol | SecurityhubInsight#network_protocol}

---

##### `NetworkSourceDomain`<sup>Optional</sup> <a name="NetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain"></a>

```go
NetworkSourceDomain interface{}
```

- *Type:* interface{}

The source domain of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_domain | SecurityhubInsight#network_source_domain}

---

##### `NetworkSourceIpV4`<sup>Optional</sup> <a name="NetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV4"></a>

```go
NetworkSourceIpV4 interface{}
```

- *Type:* interface{}

The source IPv4 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_ip_v4 | SecurityhubInsight#network_source_ip_v4}

---

##### `NetworkSourceIpV6`<sup>Optional</sup> <a name="NetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV6"></a>

```go
NetworkSourceIpV6 interface{}
```

- *Type:* interface{}

The source IPv6 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_ip_v6 | SecurityhubInsight#network_source_ip_v6}

---

##### `NetworkSourceMac`<sup>Optional</sup> <a name="NetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac"></a>

```go
NetworkSourceMac interface{}
```

- *Type:* interface{}

The source media access control (MAC) address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_mac | SecurityhubInsight#network_source_mac}

---

##### `NetworkSourcePort`<sup>Optional</sup> <a name="NetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort"></a>

```go
NetworkSourcePort interface{}
```

- *Type:* interface{}

The source port of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_port | SecurityhubInsight#network_source_port}

---

##### `NoteText`<sup>Optional</sup> <a name="NoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteText"></a>

```go
NoteText interface{}
```

- *Type:* interface{}

The text of a note.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_text | SecurityhubInsight#note_text}

---

##### `NoteUpdatedAt`<sup>Optional</sup> <a name="NoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt"></a>

```go
NoteUpdatedAt interface{}
```

- *Type:* interface{}

The timestamp of when the note was updated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_updated_at | SecurityhubInsight#note_updated_at}

---

##### `NoteUpdatedBy`<sup>Optional</sup> <a name="NoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy"></a>

```go
NoteUpdatedBy interface{}
```

- *Type:* interface{}

The principal that created a note.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_updated_by | SecurityhubInsight#note_updated_by}

---

##### `ProcessLaunchedAt`<sup>Optional</sup> <a name="ProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt"></a>

```go
ProcessLaunchedAt interface{}
```

- *Type:* interface{}

A timestamp that identifies when the process was launched.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_launched_at | SecurityhubInsight#process_launched_at}

---

##### `ProcessName`<sup>Optional</sup> <a name="ProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processName"></a>

```go
ProcessName interface{}
```

- *Type:* interface{}

The name of the process.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_name | SecurityhubInsight#process_name}

---

##### `ProcessParentPid`<sup>Optional</sup> <a name="ProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processParentPid"></a>

```go
ProcessParentPid interface{}
```

- *Type:* interface{}

The parent process ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_parent_pid | SecurityhubInsight#process_parent_pid}

---

##### `ProcessPath`<sup>Optional</sup> <a name="ProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPath"></a>

```go
ProcessPath interface{}
```

- *Type:* interface{}

The path to the process executable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_path | SecurityhubInsight#process_path}

---

##### `ProcessPid`<sup>Optional</sup> <a name="ProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPid"></a>

```go
ProcessPid interface{}
```

- *Type:* interface{}

The process ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_pid | SecurityhubInsight#process_pid}

---

##### `ProcessTerminatedAt`<sup>Optional</sup> <a name="ProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt"></a>

```go
ProcessTerminatedAt interface{}
```

- *Type:* interface{}

A timestamp that identifies when the process was terminated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_terminated_at | SecurityhubInsight#process_terminated_at}

---

##### `ProductArn`<sup>Optional</sup> <a name="ProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productArn"></a>

```go
ProductArn interface{}
```

- *Type:* interface{}

The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_arn | SecurityhubInsight#product_arn}

---

##### `ProductFields`<sup>Optional</sup> <a name="ProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productFields"></a>

```go
ProductFields interface{}
```

- *Type:* interface{}

A data type where security findings providers can include additional solution-specific details that aren't part of the defined AwsSecurityFinding format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_fields | SecurityhubInsight#product_fields}

---

##### `ProductName`<sup>Optional</sup> <a name="ProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productName"></a>

```go
ProductName interface{}
```

- *Type:* interface{}

The name of the solution (product) that generates findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_name | SecurityhubInsight#product_name}

---

##### `RecommendationText`<sup>Optional</sup> <a name="RecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recommendationText"></a>

```go
RecommendationText interface{}
```

- *Type:* interface{}

The recommendation of what to do about the issue described in a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#recommendation_text | SecurityhubInsight#recommendation_text}

---

##### `RecordState`<sup>Optional</sup> <a name="RecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recordState"></a>

```go
RecordState interface{}
```

- *Type:* interface{}

The updated record state for the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#record_state | SecurityhubInsight#record_state}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.region"></a>

```go
Region interface{}
```

- *Type:* interface{}

The Region from which the finding was generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#region | SecurityhubInsight#region}

---

##### `RelatedFindingsId`<sup>Optional</sup> <a name="RelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId"></a>

```go
RelatedFindingsId interface{}
```

- *Type:* interface{}

The solution-generated identifier for a related finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#related_findings_id | SecurityhubInsight#related_findings_id}

---

##### `RelatedFindingsProductArn`<sup>Optional</sup> <a name="RelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn"></a>

```go
RelatedFindingsProductArn interface{}
```

- *Type:* interface{}

The ARN of the solution that generated a related finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#related_findings_product_arn | SecurityhubInsight#related_findings_product_arn}

---

##### `ResourceApplicationArn`<sup>Optional</sup> <a name="ResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationArn"></a>

```go
ResourceApplicationArn interface{}
```

- *Type:* interface{}

The ARN of the application that is related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_application_arn | SecurityhubInsight#resource_application_arn}

---

##### `ResourceApplicationName`<sup>Optional</sup> <a name="ResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationName"></a>

```go
ResourceApplicationName interface{}
```

- *Type:* interface{}

The name of the application that is related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_application_name | SecurityhubInsight#resource_application_name}

---

##### `ResourceAwsEc2InstanceIamInstanceProfileArn`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```go
ResourceAwsEc2InstanceIamInstanceProfileArn interface{}
```

- *Type:* interface{}

The IAM profile ARN of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_iam_instance_profile_arn | SecurityhubInsight#resource_aws_ec_2_instance_iam_instance_profile_arn}

---

##### `ResourceAwsEc2InstanceImageId`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId"></a>

```go
ResourceAwsEc2InstanceImageId interface{}
```

- *Type:* interface{}

The Amazon Machine Image (AMI) ID of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_image_id | SecurityhubInsight#resource_aws_ec_2_instance_image_id}

---

##### `ResourceAwsEc2InstanceIpV4Addresses`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV4Addresses"></a>

```go
ResourceAwsEc2InstanceIpV4Addresses interface{}
```

- *Type:* interface{}

The IPv4 addresses associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_ip_v4_addresses | SecurityhubInsight#resource_aws_ec_2_instance_ip_v4_addresses}

---

##### `ResourceAwsEc2InstanceIpV6Addresses`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV6Addresses"></a>

```go
ResourceAwsEc2InstanceIpV6Addresses interface{}
```

- *Type:* interface{}

The IPv6 addresses associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_ip_v6_addresses | SecurityhubInsight#resource_aws_ec_2_instance_ip_v6_addresses}

---

##### `ResourceAwsEc2InstanceKeyName`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName"></a>

```go
ResourceAwsEc2InstanceKeyName interface{}
```

- *Type:* interface{}

The key name associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_key_name | SecurityhubInsight#resource_aws_ec_2_instance_key_name}

---

##### `ResourceAwsEc2InstanceLaunchedAt`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt"></a>

```go
ResourceAwsEc2InstanceLaunchedAt interface{}
```

- *Type:* interface{}

The date and time the instance was launched.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_launched_at | SecurityhubInsight#resource_aws_ec_2_instance_launched_at}

---

##### `ResourceAwsEc2InstanceSubnetId`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId"></a>

```go
ResourceAwsEc2InstanceSubnetId interface{}
```

- *Type:* interface{}

The identifier of the subnet that the instance was launched in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_subnet_id | SecurityhubInsight#resource_aws_ec_2_instance_subnet_id}

---

##### `ResourceAwsEc2InstanceType`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType"></a>

```go
ResourceAwsEc2InstanceType interface{}
```

- *Type:* interface{}

The instance type of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_type | SecurityhubInsight#resource_aws_ec_2_instance_type}

---

##### `ResourceAwsEc2InstanceVpcId`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId"></a>

```go
ResourceAwsEc2InstanceVpcId interface{}
```

- *Type:* interface{}

The identifier of the VPC that the instance was launched in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_vpc_id | SecurityhubInsight#resource_aws_ec_2_instance_vpc_id}

---

##### `ResourceAwsIamAccessKeyCreatedAt`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt"></a>

```go
ResourceAwsIamAccessKeyCreatedAt interface{}
```

- *Type:* interface{}

The creation date/time of the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_created_at | SecurityhubInsight#resource_aws_iam_access_key_created_at}

---

##### `ResourceAwsIamAccessKeyPrincipalName`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyPrincipalName"></a>

```go
ResourceAwsIamAccessKeyPrincipalName interface{}
```

- *Type:* interface{}

The name of the principal that is associated with an IAM access key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_principal_name | SecurityhubInsight#resource_aws_iam_access_key_principal_name}

---

##### `ResourceAwsIamAccessKeyStatus`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus"></a>

```go
ResourceAwsIamAccessKeyStatus interface{}
```

- *Type:* interface{}

The status of the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_status | SecurityhubInsight#resource_aws_iam_access_key_status}

---

##### `ResourceAwsIamAccessKeyUserName`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName"></a>

```go
ResourceAwsIamAccessKeyUserName interface{}
```

- *Type:* interface{}

The user associated with the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_user_name | SecurityhubInsight#resource_aws_iam_access_key_user_name}

---

##### `ResourceAwsIamUserUserName`<sup>Optional</sup> <a name="ResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamUserUserName"></a>

```go
ResourceAwsIamUserUserName interface{}
```

- *Type:* interface{}

The name of an IAM user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_user_user_name | SecurityhubInsight#resource_aws_iam_user_user_name}

---

##### `ResourceAwsS3BucketOwnerId`<sup>Optional</sup> <a name="ResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId"></a>

```go
ResourceAwsS3BucketOwnerId interface{}
```

- *Type:* interface{}

The canonical user ID of the owner of the S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_id | SecurityhubInsight#resource_aws_s3_bucket_owner_id}

---

##### `ResourceAwsS3BucketOwnerName`<sup>Optional</sup> <a name="ResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName"></a>

```go
ResourceAwsS3BucketOwnerName interface{}
```

- *Type:* interface{}

The display name of the owner of the S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_name | SecurityhubInsight#resource_aws_s3_bucket_owner_name}

---

##### `ResourceContainerImageId`<sup>Optional</sup> <a name="ResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId"></a>

```go
ResourceContainerImageId interface{}
```

- *Type:* interface{}

The identifier of the image related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_image_id | SecurityhubInsight#resource_container_image_id}

---

##### `ResourceContainerImageName`<sup>Optional</sup> <a name="ResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName"></a>

```go
ResourceContainerImageName interface{}
```

- *Type:* interface{}

The name of the image related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_image_name | SecurityhubInsight#resource_container_image_name}

---

##### `ResourceContainerLaunchedAt`<sup>Optional</sup> <a name="ResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt"></a>

```go
ResourceContainerLaunchedAt interface{}
```

- *Type:* interface{}

A timestamp that identifies when the container was started.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_launched_at | SecurityhubInsight#resource_container_launched_at}

---

##### `ResourceContainerName`<sup>Optional</sup> <a name="ResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName"></a>

```go
ResourceContainerName interface{}
```

- *Type:* interface{}

The name of the container related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_name | SecurityhubInsight#resource_container_name}

---

##### `ResourceDetailsOther`<sup>Optional</sup> <a name="ResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther"></a>

```go
ResourceDetailsOther interface{}
```

- *Type:* interface{}

The details of a resource that doesn't have a specific subfield for the resource type defined.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_details_other | SecurityhubInsight#resource_details_other}

---

##### `ResourceId`<sup>Optional</sup> <a name="ResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceId"></a>

```go
ResourceId interface{}
```

- *Type:* interface{}

The canonical identifier for the given resource type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_id | SecurityhubInsight#resource_id}

---

##### `ResourcePartition`<sup>Optional</sup> <a name="ResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition"></a>

```go
ResourcePartition interface{}
```

- *Type:* interface{}

The canonical AWS partition name that the Region is assigned to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_partition | SecurityhubInsight#resource_partition}

---

##### `ResourceRegion`<sup>Optional</sup> <a name="ResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion"></a>

```go
ResourceRegion interface{}
```

- *Type:* interface{}

The canonical AWS external Region name where this resource is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_region | SecurityhubInsight#resource_region}

---

##### `ResourceTags`<sup>Optional</sup> <a name="ResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceTags"></a>

```go
ResourceTags interface{}
```

- *Type:* interface{}

A list of AWS tags associated with a resource at the time the finding was processed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_tags | SecurityhubInsight#resource_tags}

---

##### `ResourceType`<sup>Optional</sup> <a name="ResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceType"></a>

```go
ResourceType interface{}
```

- *Type:* interface{}

Specifies the type of the resource that details are provided for.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_type | SecurityhubInsight#resource_type}

---

##### `Sample`<sup>Optional</sup> <a name="Sample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sample"></a>

```go
Sample interface{}
```

- *Type:* interface{}

Indicates whether or not sample findings are included in the filter results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#sample | SecurityhubInsight#sample}

---

##### `SeverityLabel`<sup>Optional</sup> <a name="SeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityLabel"></a>

```go
SeverityLabel interface{}
```

- *Type:* interface{}

The label of a finding's severity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_label | SecurityhubInsight#severity_label}

---

##### `SeverityNormalized`<sup>Optional</sup> <a name="SeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityNormalized"></a>

```go
SeverityNormalized interface{}
```

- *Type:* interface{}

The normalized severity of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_normalized | SecurityhubInsight#severity_normalized}

---

##### `SeverityProduct`<sup>Optional</sup> <a name="SeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityProduct"></a>

```go
SeverityProduct interface{}
```

- *Type:* interface{}

The native severity as defined by the security findings provider's solution that generated the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_product | SecurityhubInsight#severity_product}

---

##### `SourceUrl`<sup>Optional</sup> <a name="SourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl"></a>

```go
SourceUrl interface{}
```

- *Type:* interface{}

A URL that links to a page about the current finding in the security findings provider's solution.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#source_url | SecurityhubInsight#source_url}

---

##### `ThreatIntelIndicatorCategory`<sup>Optional</sup> <a name="ThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory"></a>

```go
ThreatIntelIndicatorCategory interface{}
```

- *Type:* interface{}

The category of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_category | SecurityhubInsight#threat_intel_indicator_category}

---

##### `ThreatIntelIndicatorLastObservedAt`<sup>Optional</sup> <a name="ThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt"></a>

```go
ThreatIntelIndicatorLastObservedAt interface{}
```

- *Type:* interface{}

A timestamp that identifies the last observation of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_last_observed_at | SecurityhubInsight#threat_intel_indicator_last_observed_at}

---

##### `ThreatIntelIndicatorSource`<sup>Optional</sup> <a name="ThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource"></a>

```go
ThreatIntelIndicatorSource interface{}
```

- *Type:* interface{}

The source of the threat intelligence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_source | SecurityhubInsight#threat_intel_indicator_source}

---

##### `ThreatIntelIndicatorSourceUrl`<sup>Optional</sup> <a name="ThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl"></a>

```go
ThreatIntelIndicatorSourceUrl interface{}
```

- *Type:* interface{}

The URL for more details from the source of the threat intelligence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_source_url | SecurityhubInsight#threat_intel_indicator_source_url}

---

##### `ThreatIntelIndicatorType`<sup>Optional</sup> <a name="ThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType"></a>

```go
ThreatIntelIndicatorType interface{}
```

- *Type:* interface{}

The type of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_type | SecurityhubInsight#threat_intel_indicator_type}

---

##### `ThreatIntelIndicatorValue`<sup>Optional</sup> <a name="ThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue"></a>

```go
ThreatIntelIndicatorValue interface{}
```

- *Type:* interface{}

The value of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_value | SecurityhubInsight#threat_intel_indicator_value}

---

##### `Title`<sup>Optional</sup> <a name="Title" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.title"></a>

```go
Title interface{}
```

- *Type:* interface{}

A finding's title.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#title | SecurityhubInsight#title}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.type"></a>

```go
Type interface{}
```

- *Type:* interface{}

A finding type in the format of namespace/category/classifier that classifies a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#type | SecurityhubInsight#type}

---

##### `UpdatedAt`<sup>Optional</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.updatedAt"></a>

```go
UpdatedAt interface{}
```

- *Type:* interface{}

An ISO8601-formatted timestamp that indicates when the security findings provider last updated the finding record.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#updated_at | SecurityhubInsight#updated_at}

---

##### `UserDefinedFields`<sup>Optional</sup> <a name="UserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.userDefinedFields"></a>

```go
UserDefinedFields interface{}
```

- *Type:* interface{}

A list of name/value string pairs associated with the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#user_defined_fields | SecurityhubInsight#user_defined_fields}

---

##### `VerificationState`<sup>Optional</sup> <a name="VerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.verificationState"></a>

```go
VerificationState interface{}
```

- *Type:* interface{}

The veracity of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#verification_state | SecurityhubInsight#verification_state}

---

##### `VulnerabilitiesExploitAvailable`<sup>Optional</sup> <a name="VulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesExploitAvailable"></a>

```go
VulnerabilitiesExploitAvailable interface{}
```

- *Type:* interface{}

Indicates whether a software vulnerability in your environment has a known exploit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#vulnerabilities_exploit_available | SecurityhubInsight#vulnerabilities_exploit_available}

---

##### `VulnerabilitiesFixAvailable`<sup>Optional</sup> <a name="VulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesFixAvailable"></a>

```go
VulnerabilitiesFixAvailable interface{}
```

- *Type:* interface{}

Indicates whether a vulnerability is fixed in a newer version of the affected software packages.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#vulnerabilities_fix_available | SecurityhubInsight#vulnerabilities_fix_available}

---

##### `WorkflowState`<sup>Optional</sup> <a name="WorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowState"></a>

```go
WorkflowState interface{}
```

- *Type:* interface{}

The workflow state of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#workflow_state | SecurityhubInsight#workflow_state}

---

##### `WorkflowStatus`<sup>Optional</sup> <a name="WorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus"></a>

```go
WorkflowStatus interface{}
```

- *Type:* interface{}

The status of the investigation into a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#workflow_status | SecurityhubInsight#workflow_status}

---

### SecurityhubInsightFiltersAwsAccountId <a name="SecurityhubInsightFiltersAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersAwsAccountId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersAwsAccountName <a name="SecurityhubInsightFiltersAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersAwsAccountName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersCompanyName <a name="SecurityhubInsightFiltersCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersCompanyName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceAssociatedStandardsId <a name="SecurityhubInsightFiltersComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlId <a name="SecurityhubInsightFiltersComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersComplianceSecurityControlId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersName <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersValue <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceStatus <a name="SecurityhubInsightFiltersComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersComplianceStatus {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersConfidence <a name="SecurityhubInsightFiltersConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersConfidence {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersCreatedAt <a name="SecurityhubInsightFiltersCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersCreatedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersCreatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersCreatedAtDateRange <a name="SecurityhubInsightFiltersCreatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersCreatedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersCriticality <a name="SecurityhubInsightFiltersCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersCriticality {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersDescription <a name="SecurityhubInsightFiltersDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersDescription {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsConfidence <a name="SecurityhubInsightFiltersFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersFindingProviderFieldsCriticality <a name="SecurityhubInsightFiltersFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsTypes <a name="SecurityhubInsightFiltersFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFindingProviderFieldsTypes {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFirstObservedAt <a name="SecurityhubInsightFiltersFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFirstObservedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersFirstObservedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersFirstObservedAtDateRange <a name="SecurityhubInsightFiltersFirstObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersFirstObservedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersGeneratorId <a name="SecurityhubInsightFiltersGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersGeneratorId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersId <a name="SecurityhubInsightFiltersId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersKeyword <a name="SecurityhubInsightFiltersKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersKeyword {
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value">Value</a></code> | <code>*string</code> | A value for the keyword. |

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value"></a>

```go
Value *string
```

- *Type:* *string

A value for the keyword.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersLastObservedAt <a name="SecurityhubInsightFiltersLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersLastObservedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersLastObservedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersLastObservedAtDateRange <a name="SecurityhubInsightFiltersLastObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersLastObservedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareName <a name="SecurityhubInsightFiltersMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersMalwareName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwarePath <a name="SecurityhubInsightFiltersMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersMalwarePath {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareState <a name="SecurityhubInsightFiltersMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersMalwareState {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareType <a name="SecurityhubInsightFiltersMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersMalwareType {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkDestinationDomain <a name="SecurityhubInsightFiltersNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkDestinationDomain {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkDestinationIpV4 <a name="SecurityhubInsightFiltersNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkDestinationIpV4 {
	Cidr: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.property.cidr">Cidr</a></code> | <code>*string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.property.cidr"></a>

```go
Cidr *string
```

- *Type:* *string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkDestinationIpV6 <a name="SecurityhubInsightFiltersNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkDestinationIpV6 {
	Cidr: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.property.cidr">Cidr</a></code> | <code>*string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.property.cidr"></a>

```go
Cidr *string
```

- *Type:* *string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkDestinationPort <a name="SecurityhubInsightFiltersNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkDestinationPort {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersNetworkDirection <a name="SecurityhubInsightFiltersNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkDirection {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkProtocol <a name="SecurityhubInsightFiltersNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkProtocol {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourceDomain <a name="SecurityhubInsightFiltersNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkSourceDomain {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourceIpV4 <a name="SecurityhubInsightFiltersNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkSourceIpV4 {
	Cidr: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.property.cidr">Cidr</a></code> | <code>*string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.property.cidr"></a>

```go
Cidr *string
```

- *Type:* *string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkSourceIpV6 <a name="SecurityhubInsightFiltersNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkSourceIpV6 {
	Cidr: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.property.cidr">Cidr</a></code> | <code>*string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.property.cidr"></a>

```go
Cidr *string
```

- *Type:* *string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkSourceMac <a name="SecurityhubInsightFiltersNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkSourceMac {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourcePort <a name="SecurityhubInsightFiltersNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNetworkSourcePort {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersNoteText <a name="SecurityhubInsightFiltersNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNoteText {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNoteUpdatedAt <a name="SecurityhubInsightFiltersNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNoteUpdatedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersNoteUpdatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersNoteUpdatedAtDateRange <a name="SecurityhubInsightFiltersNoteUpdatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNoteUpdatedBy <a name="SecurityhubInsightFiltersNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersNoteUpdatedBy {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessLaunchedAt <a name="SecurityhubInsightFiltersProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProcessLaunchedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersProcessLaunchedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersProcessLaunchedAtDateRange <a name="SecurityhubInsightFiltersProcessLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessName <a name="SecurityhubInsightFiltersProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProcessName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessParentPid <a name="SecurityhubInsightFiltersProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProcessParentPid {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersProcessPath <a name="SecurityhubInsightFiltersProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProcessPath {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessPid <a name="SecurityhubInsightFiltersProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProcessPid {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersProcessTerminatedAt <a name="SecurityhubInsightFiltersProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProcessTerminatedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersProcessTerminatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersProcessTerminatedAtDateRange <a name="SecurityhubInsightFiltersProcessTerminatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductArn <a name="SecurityhubInsightFiltersProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProductArn {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductFields <a name="SecurityhubInsightFiltersProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProductFields {
	Comparison: *string,
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key">Key</a></code> | <code>*string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key"></a>

```go
Key *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductName <a name="SecurityhubInsightFiltersProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersProductName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRecommendationText <a name="SecurityhubInsightFiltersRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersRecommendationText {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRecordState <a name="SecurityhubInsightFiltersRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersRecordState {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRegion <a name="SecurityhubInsightFiltersRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersRegion {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRelatedFindingsId <a name="SecurityhubInsightFiltersRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersRelatedFindingsId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRelatedFindingsProductArn <a name="SecurityhubInsightFiltersRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersRelatedFindingsProductArn {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceApplicationArn <a name="SecurityhubInsightFiltersResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceApplicationArn {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceApplicationName <a name="SecurityhubInsightFiltersResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceApplicationName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceImageId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses {
	Cidr: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.property.cidr">Cidr</a></code> | <code>*string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.property.cidr"></a>

```go
Cidr *string
```

- *Type:* *string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses {
	Cidr: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.property.cidr">Cidr</a></code> | <code>*string</code> | A finding's CIDR value. |

---

##### `Cidr`<sup>Optional</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.property.cidr"></a>

```go
Cidr *string
```

- *Type:* *string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceType <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamUserUserName <a name="SecurityhubInsightFiltersResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsIamUserUserName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerId <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerName <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerImageId <a name="SecurityhubInsightFiltersResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceContainerImageId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerImageName <a name="SecurityhubInsightFiltersResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceContainerImageName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerLaunchedAt <a name="SecurityhubInsightFiltersResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceContainerLaunchedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerName <a name="SecurityhubInsightFiltersResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceContainerName {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceDetailsOther <a name="SecurityhubInsightFiltersResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceDetailsOther {
	Comparison: *string,
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key">Key</a></code> | <code>*string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key"></a>

```go
Key *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceId <a name="SecurityhubInsightFiltersResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceId {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourcePartition <a name="SecurityhubInsightFiltersResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourcePartition {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceRegion <a name="SecurityhubInsightFiltersResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceRegion {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceTags <a name="SecurityhubInsightFiltersResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceTags {
	Comparison: *string,
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key">Key</a></code> | <code>*string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key"></a>

```go
Key *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceType <a name="SecurityhubInsightFiltersResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersResourceType {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSample <a name="SecurityhubInsightFiltersSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersSample {
	Value: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.property.value">Value</a></code> | <code>interface{}</code> | The value of the boolean. |

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.property.value"></a>

```go
Value interface{}
```

- *Type:* interface{}

The value of the boolean.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSeverityLabel <a name="SecurityhubInsightFiltersSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersSeverityLabel {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSeverityNormalized <a name="SecurityhubInsightFiltersSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersSeverityNormalized {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersSeverityProduct <a name="SecurityhubInsightFiltersSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersSeverityProduct {
	Eq: *f64,
	Gte: *f64,
	Lte: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.eq">Eq</a></code> | <code>*f64</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.gte">Gte</a></code> | <code>*f64</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.lte">Lte</a></code> | <code>*f64</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `Eq`<sup>Optional</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.eq"></a>

```go
Eq *f64
```

- *Type:* *f64

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `Gte`<sup>Optional</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.gte"></a>

```go
Gte *f64
```

- *Type:* *f64

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `Lte`<sup>Optional</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.lte"></a>

```go
Lte *f64
```

- *Type:* *f64

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersSourceUrl <a name="SecurityhubInsightFiltersSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersSourceUrl {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorCategory <a name="SecurityhubInsightFiltersThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorSource <a name="SecurityhubInsightFiltersThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersThreatIntelIndicatorSource {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl <a name="SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorType <a name="SecurityhubInsightFiltersThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersThreatIntelIndicatorType {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorValue <a name="SecurityhubInsightFiltersThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersThreatIntelIndicatorValue {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersTitle <a name="SecurityhubInsightFiltersTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersTitle {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersType <a name="SecurityhubInsightFiltersType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersType {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersUpdatedAt <a name="SecurityhubInsightFiltersUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersUpdatedAt {
	DateRange: github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange,
	End: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end">End</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start">Start</a></code> | <code>*string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `DateRange`<sup>Optional</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange"></a>

```go
DateRange SecurityhubInsightFiltersUpdatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `End`<sup>Optional</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end"></a>

```go
End *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start"></a>

```go
Start *string
```

- *Type:* *string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersUpdatedAtDateRange <a name="SecurityhubInsightFiltersUpdatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersUpdatedAtDateRange {
	Unit: *string,
	Value: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit">Unit</a></code> | <code>*string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value">Value</a></code> | <code>*f64</code> | A date range value for the date filter. |

---

##### `Unit`<sup>Optional</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit"></a>

```go
Unit *string
```

- *Type:* *string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value"></a>

```go
Value *f64
```

- *Type:* *f64

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersUserDefinedFields <a name="SecurityhubInsightFiltersUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersUserDefinedFields {
	Comparison: *string,
	Key: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.key">Key</a></code> | <code>*string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.key"></a>

```go
Key *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVerificationState <a name="SecurityhubInsightFiltersVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersVerificationState {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVulnerabilitiesExploitAvailable <a name="SecurityhubInsightFiltersVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVulnerabilitiesFixAvailable <a name="SecurityhubInsightFiltersVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersWorkflowState <a name="SecurityhubInsightFiltersWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersWorkflowState {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersWorkflowStatus <a name="SecurityhubInsightFiltersWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

&securityhubinsight.SecurityhubInsightFiltersWorkflowStatus {
	Comparison: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison">Comparison</a></code> | <code>*string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value">Value</a></code> | <code>*string</code> | Non-empty string definition. |

---

##### `Comparison`<sup>Optional</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison"></a>

```go
Comparison *string
```

- *Type:* *string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value"></a>

```go
Value *string
```

- *Type:* *string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

## Classes <a name="Classes" id="Classes"></a>

### SecurityhubInsightFiltersConfidenceList <a name="SecurityhubInsightFiltersConfidenceList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersConfidenceList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SecurityhubInsightFiltersConfidenceList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get"></a>

```go
func Get(index *f64) SecurityhubInsightFiltersConfidenceOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersConfidenceOutputReference <a name="SecurityhubInsightFiltersConfidenceOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersConfidenceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SecurityhubInsightFiltersConfidenceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq">ResetEq</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte">ResetGte</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte">ResetLte</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEq` <a name="ResetEq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq"></a>

```go
func ResetEq()
```

##### `ResetGte` <a name="ResetGte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte"></a>

```go
func ResetGte()
```

##### `ResetLte` <a name="ResetLte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte"></a>

```go
func ResetLte()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput">EqInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput">GteInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput">LteInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq">Eq</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte">Gte</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte">Lte</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `EqInput`<sup>Optional</sup> <a name="EqInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput"></a>

```go
func EqInput() *f64
```

- *Type:* *f64

---

##### `GteInput`<sup>Optional</sup> <a name="GteInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput"></a>

```go
func GteInput() *f64
```

- *Type:* *f64

---

##### `LteInput`<sup>Optional</sup> <a name="LteInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput"></a>

```go
func LteInput() *f64
```

- *Type:* *f64

---

##### `Eq`<sup>Required</sup> <a name="Eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq"></a>

```go
func Eq() *f64
```

- *Type:* *f64

---

##### `Gte`<sup>Required</sup> <a name="Gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte"></a>

```go
func Gte() *f64
```

- *Type:* *f64

---

##### `Lte`<sup>Required</sup> <a name="Lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte"></a>

```go
func Lte() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersCreatedAtDateRangeOutputReference <a name="SecurityhubInsightFiltersCreatedAtDateRangeOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersCreatedAtDateRangeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SecurityhubInsightFiltersCreatedAtDateRangeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetUnit">ResetUnit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetUnit` <a name="ResetUnit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetUnit"></a>

```go
func ResetUnit()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput">UnitInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput">ValueInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit">Unit</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value">Value</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `UnitInput`<sup>Optional</sup> <a name="UnitInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput"></a>

```go
func UnitInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput"></a>

```go
func ValueInput() *f64
```

- *Type:* *f64

---

##### `Unit`<sup>Required</sup> <a name="Unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit"></a>

```go
func Unit() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value"></a>

```go
func Value() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersCreatedAtList <a name="SecurityhubInsightFiltersCreatedAtList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersCreatedAtList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SecurityhubInsightFiltersCreatedAtList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get"></a>

```go
func Get(index *f64) SecurityhubInsightFiltersCreatedAtOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersCreatedAtOutputReference <a name="SecurityhubInsightFiltersCreatedAtOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersCreatedAtOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SecurityhubInsightFiltersCreatedAtOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange">PutDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange">ResetDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd">ResetEnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart">ResetStart</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutDateRange` <a name="PutDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange"></a>

```go
func PutDateRange(value SecurityhubInsightFiltersCreatedAtDateRange)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---

##### `ResetDateRange` <a name="ResetDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange"></a>

```go
func ResetDateRange()
```

##### `ResetEnd` <a name="ResetEnd" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd"></a>

```go
func ResetEnd()
```

##### `ResetStart` <a name="ResetStart" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart"></a>

```go
func ResetStart()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput">DateRangeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput">EndInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput">StartInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end">End</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start">Start</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DateRange`<sup>Required</sup> <a name="DateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange"></a>

```go
func DateRange() SecurityhubInsightFiltersCreatedAtDateRangeOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a>

---

##### `DateRangeInput`<sup>Optional</sup> <a name="DateRangeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput"></a>

```go
func DateRangeInput() interface{}
```

- *Type:* interface{}

---

##### `EndInput`<sup>Optional</sup> <a name="EndInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput"></a>

```go
func EndInput() *string
```

- *Type:* *string

---

##### `StartInput`<sup>Optional</sup> <a name="StartInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput"></a>

```go
func StartInput() *string
```

- *Type:* *string

---

##### `End`<sup>Required</sup> <a name="End" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end"></a>

```go
func End() *string
```

- *Type:* *string

---

##### `Start`<sup>Required</sup> <a name="Start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start"></a>

```go
func Start() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersIdList <a name="SecurityhubInsightFiltersIdList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersIdList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SecurityhubInsightFiltersIdList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get"></a>

```go
func Get(index *f64) SecurityhubInsightFiltersIdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersIdOutputReference <a name="SecurityhubInsightFiltersIdOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersIdOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SecurityhubInsightFiltersIdOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetComparison">ResetComparison</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetComparison` <a name="ResetComparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetComparison"></a>

```go
func ResetComparison()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput">ComparisonInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison">Comparison</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ComparisonInput`<sup>Optional</sup> <a name="ComparisonInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput"></a>

```go
func ComparisonInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Comparison`<sup>Required</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison"></a>

```go
func Comparison() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersKeywordList <a name="SecurityhubInsightFiltersKeywordList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersKeywordList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SecurityhubInsightFiltersKeywordList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get"></a>

```go
func Get(index *f64) SecurityhubInsightFiltersKeywordOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersKeywordOutputReference <a name="SecurityhubInsightFiltersKeywordOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersKeywordOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SecurityhubInsightFiltersKeywordOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersNetworkSourceIpV4List <a name="SecurityhubInsightFiltersNetworkSourceIpV4List" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersNetworkSourceIpV4List(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SecurityhubInsightFiltersNetworkSourceIpV4List
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get"></a>

```go
func Get(index *f64) SecurityhubInsightFiltersNetworkSourceIpV4OutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersNetworkSourceIpV4OutputReference <a name="SecurityhubInsightFiltersNetworkSourceIpV4OutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersNetworkSourceIpV4OutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SecurityhubInsightFiltersNetworkSourceIpV4OutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resetCidr">ResetCidr</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCidr` <a name="ResetCidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resetCidr"></a>

```go
func ResetCidr()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidrInput">CidrInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr">Cidr</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CidrInput`<sup>Optional</sup> <a name="CidrInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidrInput"></a>

```go
func CidrInput() *string
```

- *Type:* *string

---

##### `Cidr`<sup>Required</sup> <a name="Cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr"></a>

```go
func Cidr() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersOutputReference <a name="SecurityhubInsightFiltersOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) SecurityhubInsightFiltersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId">PutAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName">PutAwsAccountName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName">PutCompanyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId">PutComplianceAssociatedStandardsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId">PutComplianceSecurityControlId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName">PutComplianceSecurityControlParametersName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue">PutComplianceSecurityControlParametersValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus">PutComplianceStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence">PutConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt">PutCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality">PutCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription">PutDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence">PutFindingProviderFieldsConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality">PutFindingProviderFieldsCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId">PutFindingProviderFieldsRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn">PutFindingProviderFieldsRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel">PutFindingProviderFieldsSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal">PutFindingProviderFieldsSeverityOriginal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes">PutFindingProviderFieldsTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt">PutFirstObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId">PutGeneratorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId">PutId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword">PutKeyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt">PutLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName">PutMalwareName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath">PutMalwarePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState">PutMalwareState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType">PutMalwareType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain">PutNetworkDestinationDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4">PutNetworkDestinationIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6">PutNetworkDestinationIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort">PutNetworkDestinationPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection">PutNetworkDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol">PutNetworkProtocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain">PutNetworkSourceDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4">PutNetworkSourceIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6">PutNetworkSourceIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac">PutNetworkSourceMac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort">PutNetworkSourcePort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText">PutNoteText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt">PutNoteUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy">PutNoteUpdatedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt">PutProcessLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName">PutProcessName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid">PutProcessParentPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath">PutProcessPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid">PutProcessPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt">PutProcessTerminatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn">PutProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields">PutProductFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName">PutProductName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText">PutRecommendationText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState">PutRecordState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion">PutRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId">PutRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn">PutRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn">PutResourceApplicationArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName">PutResourceApplicationName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn">PutResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId">PutResourceAwsEc2InstanceImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses">PutResourceAwsEc2InstanceIpV4Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses">PutResourceAwsEc2InstanceIpV6Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName">PutResourceAwsEc2InstanceKeyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt">PutResourceAwsEc2InstanceLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId">PutResourceAwsEc2InstanceSubnetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType">PutResourceAwsEc2InstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId">PutResourceAwsEc2InstanceVpcId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt">PutResourceAwsIamAccessKeyCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName">PutResourceAwsIamAccessKeyPrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus">PutResourceAwsIamAccessKeyStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName">PutResourceAwsIamAccessKeyUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName">PutResourceAwsIamUserUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId">PutResourceAwsS3BucketOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName">PutResourceAwsS3BucketOwnerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId">PutResourceContainerImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName">PutResourceContainerImageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt">PutResourceContainerLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName">PutResourceContainerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther">PutResourceDetailsOther</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId">PutResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition">PutResourcePartition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion">PutResourceRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags">PutResourceTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType">PutResourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample">PutSample</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel">PutSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized">PutSeverityNormalized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct">PutSeverityProduct</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl">PutSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory">PutThreatIntelIndicatorCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt">PutThreatIntelIndicatorLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource">PutThreatIntelIndicatorSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl">PutThreatIntelIndicatorSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType">PutThreatIntelIndicatorType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue">PutThreatIntelIndicatorValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle">PutTitle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType">PutType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt">PutUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields">PutUserDefinedFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState">PutVerificationState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable">PutVulnerabilitiesExploitAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable">PutVulnerabilitiesFixAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState">PutWorkflowState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus">PutWorkflowStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId">ResetAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName">ResetAwsAccountName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName">ResetCompanyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId">ResetComplianceAssociatedStandardsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId">ResetComplianceSecurityControlId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName">ResetComplianceSecurityControlParametersName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue">ResetComplianceSecurityControlParametersValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus">ResetComplianceStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence">ResetConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt">ResetCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality">ResetCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence">ResetFindingProviderFieldsConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality">ResetFindingProviderFieldsCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId">ResetFindingProviderFieldsRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn">ResetFindingProviderFieldsRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel">ResetFindingProviderFieldsSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal">ResetFindingProviderFieldsSeverityOriginal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes">ResetFindingProviderFieldsTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt">ResetFirstObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId">ResetGeneratorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId">ResetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword">ResetKeyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt">ResetLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName">ResetMalwareName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath">ResetMalwarePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState">ResetMalwareState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType">ResetMalwareType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain">ResetNetworkDestinationDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV4">ResetNetworkDestinationIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV6">ResetNetworkDestinationIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort">ResetNetworkDestinationPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection">ResetNetworkDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol">ResetNetworkProtocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain">ResetNetworkSourceDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV4">ResetNetworkSourceIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV6">ResetNetworkSourceIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac">ResetNetworkSourceMac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort">ResetNetworkSourcePort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText">ResetNoteText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt">ResetNoteUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy">ResetNoteUpdatedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt">ResetProcessLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName">ResetProcessName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid">ResetProcessParentPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath">ResetProcessPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid">ResetProcessPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt">ResetProcessTerminatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn">ResetProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields">ResetProductFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName">ResetProductName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText">ResetRecommendationText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState">ResetRecordState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRegion">ResetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId">ResetRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn">ResetRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationArn">ResetResourceApplicationArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationName">ResetResourceApplicationName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn">ResetResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId">ResetResourceAwsEc2InstanceImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV4Addresses">ResetResourceAwsEc2InstanceIpV4Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV6Addresses">ResetResourceAwsEc2InstanceIpV6Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName">ResetResourceAwsEc2InstanceKeyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt">ResetResourceAwsEc2InstanceLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId">ResetResourceAwsEc2InstanceSubnetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType">ResetResourceAwsEc2InstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId">ResetResourceAwsEc2InstanceVpcId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt">ResetResourceAwsIamAccessKeyCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyPrincipalName">ResetResourceAwsIamAccessKeyPrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus">ResetResourceAwsIamAccessKeyStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName">ResetResourceAwsIamAccessKeyUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamUserUserName">ResetResourceAwsIamUserUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId">ResetResourceAwsS3BucketOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName">ResetResourceAwsS3BucketOwnerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId">ResetResourceContainerImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName">ResetResourceContainerImageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt">ResetResourceContainerLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName">ResetResourceContainerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther">ResetResourceDetailsOther</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId">ResetResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition">ResetResourcePartition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion">ResetResourceRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags">ResetResourceTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType">ResetResourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSample">ResetSample</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel">ResetSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityNormalized">ResetSeverityNormalized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityProduct">ResetSeverityProduct</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl">ResetSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory">ResetThreatIntelIndicatorCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt">ResetThreatIntelIndicatorLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource">ResetThreatIntelIndicatorSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl">ResetThreatIntelIndicatorSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType">ResetThreatIntelIndicatorType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue">ResetThreatIntelIndicatorValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle">ResetTitle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType">ResetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt">ResetUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedFields">ResetUserDefinedFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState">ResetVerificationState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesExploitAvailable">ResetVulnerabilitiesExploitAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesFixAvailable">ResetVulnerabilitiesFixAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowState">ResetWorkflowState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus">ResetWorkflowStatus</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAwsAccountId` <a name="PutAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId"></a>

```go
func PutAwsAccountId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutAwsAccountName` <a name="PutAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName"></a>

```go
func PutAwsAccountName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutCompanyName` <a name="PutCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName"></a>

```go
func PutCompanyName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutComplianceAssociatedStandardsId` <a name="PutComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId"></a>

```go
func PutComplianceAssociatedStandardsId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutComplianceSecurityControlId` <a name="PutComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId"></a>

```go
func PutComplianceSecurityControlId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutComplianceSecurityControlParametersName` <a name="PutComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName"></a>

```go
func PutComplianceSecurityControlParametersName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutComplianceSecurityControlParametersValue` <a name="PutComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue"></a>

```go
func PutComplianceSecurityControlParametersValue(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue.parameter.value"></a>

- *Type:* interface{}

---

##### `PutComplianceStatus` <a name="PutComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus"></a>

```go
func PutComplianceStatus(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus.parameter.value"></a>

- *Type:* interface{}

---

##### `PutConfidence` <a name="PutConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence"></a>

```go
func PutConfidence(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence.parameter.value"></a>

- *Type:* interface{}

---

##### `PutCreatedAt` <a name="PutCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt"></a>

```go
func PutCreatedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutCriticality` <a name="PutCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality"></a>

```go
func PutCriticality(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality.parameter.value"></a>

- *Type:* interface{}

---

##### `PutDescription` <a name="PutDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription"></a>

```go
func PutDescription(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFindingProviderFieldsConfidence` <a name="PutFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence"></a>

```go
func PutFindingProviderFieldsConfidence(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFindingProviderFieldsCriticality` <a name="PutFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality"></a>

```go
func PutFindingProviderFieldsCriticality(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFindingProviderFieldsRelatedFindingsId` <a name="PutFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId"></a>

```go
func PutFindingProviderFieldsRelatedFindingsId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFindingProviderFieldsRelatedFindingsProductArn` <a name="PutFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn"></a>

```go
func PutFindingProviderFieldsRelatedFindingsProductArn(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFindingProviderFieldsSeverityLabel` <a name="PutFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel"></a>

```go
func PutFindingProviderFieldsSeverityLabel(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFindingProviderFieldsSeverityOriginal` <a name="PutFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal"></a>

```go
func PutFindingProviderFieldsSeverityOriginal(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFindingProviderFieldsTypes` <a name="PutFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes"></a>

```go
func PutFindingProviderFieldsTypes(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFirstObservedAt` <a name="PutFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt"></a>

```go
func PutFirstObservedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutGeneratorId` <a name="PutGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId"></a>

```go
func PutGeneratorId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutId` <a name="PutId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId"></a>

```go
func PutId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutKeyword` <a name="PutKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword"></a>

```go
func PutKeyword(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword.parameter.value"></a>

- *Type:* interface{}

---

##### `PutLastObservedAt` <a name="PutLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt"></a>

```go
func PutLastObservedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutMalwareName` <a name="PutMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName"></a>

```go
func PutMalwareName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutMalwarePath` <a name="PutMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath"></a>

```go
func PutMalwarePath(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath.parameter.value"></a>

- *Type:* interface{}

---

##### `PutMalwareState` <a name="PutMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState"></a>

```go
func PutMalwareState(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState.parameter.value"></a>

- *Type:* interface{}

---

##### `PutMalwareType` <a name="PutMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType"></a>

```go
func PutMalwareType(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkDestinationDomain` <a name="PutNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain"></a>

```go
func PutNetworkDestinationDomain(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkDestinationIpV4` <a name="PutNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4"></a>

```go
func PutNetworkDestinationIpV4(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkDestinationIpV6` <a name="PutNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6"></a>

```go
func PutNetworkDestinationIpV6(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkDestinationPort` <a name="PutNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort"></a>

```go
func PutNetworkDestinationPort(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkDirection` <a name="PutNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection"></a>

```go
func PutNetworkDirection(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkProtocol` <a name="PutNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol"></a>

```go
func PutNetworkProtocol(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkSourceDomain` <a name="PutNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain"></a>

```go
func PutNetworkSourceDomain(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkSourceIpV4` <a name="PutNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4"></a>

```go
func PutNetworkSourceIpV4(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkSourceIpV6` <a name="PutNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6"></a>

```go
func PutNetworkSourceIpV6(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkSourceMac` <a name="PutNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac"></a>

```go
func PutNetworkSourceMac(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNetworkSourcePort` <a name="PutNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort"></a>

```go
func PutNetworkSourcePort(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNoteText` <a name="PutNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText"></a>

```go
func PutNoteText(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNoteUpdatedAt` <a name="PutNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt"></a>

```go
func PutNoteUpdatedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutNoteUpdatedBy` <a name="PutNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy"></a>

```go
func PutNoteUpdatedBy(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProcessLaunchedAt` <a name="PutProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt"></a>

```go
func PutProcessLaunchedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProcessName` <a name="PutProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName"></a>

```go
func PutProcessName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProcessParentPid` <a name="PutProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid"></a>

```go
func PutProcessParentPid(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProcessPath` <a name="PutProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath"></a>

```go
func PutProcessPath(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProcessPid` <a name="PutProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid"></a>

```go
func PutProcessPid(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProcessTerminatedAt` <a name="PutProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt"></a>

```go
func PutProcessTerminatedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProductArn` <a name="PutProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn"></a>

```go
func PutProductArn(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProductFields` <a name="PutProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields"></a>

```go
func PutProductFields(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProductName` <a name="PutProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName"></a>

```go
func PutProductName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutRecommendationText` <a name="PutRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText"></a>

```go
func PutRecommendationText(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText.parameter.value"></a>

- *Type:* interface{}

---

##### `PutRecordState` <a name="PutRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState"></a>

```go
func PutRecordState(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState.parameter.value"></a>

- *Type:* interface{}

---

##### `PutRegion` <a name="PutRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion"></a>

```go
func PutRegion(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion.parameter.value"></a>

- *Type:* interface{}

---

##### `PutRelatedFindingsId` <a name="PutRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId"></a>

```go
func PutRelatedFindingsId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutRelatedFindingsProductArn` <a name="PutRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn"></a>

```go
func PutRelatedFindingsProductArn(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceApplicationArn` <a name="PutResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn"></a>

```go
func PutResourceApplicationArn(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceApplicationName` <a name="PutResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName"></a>

```go
func PutResourceApplicationName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceIamInstanceProfileArn` <a name="PutResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```go
func PutResourceAwsEc2InstanceIamInstanceProfileArn(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceImageId` <a name="PutResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId"></a>

```go
func PutResourceAwsEc2InstanceImageId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceIpV4Addresses` <a name="PutResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses"></a>

```go
func PutResourceAwsEc2InstanceIpV4Addresses(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceIpV6Addresses` <a name="PutResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses"></a>

```go
func PutResourceAwsEc2InstanceIpV6Addresses(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceKeyName` <a name="PutResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName"></a>

```go
func PutResourceAwsEc2InstanceKeyName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceLaunchedAt` <a name="PutResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt"></a>

```go
func PutResourceAwsEc2InstanceLaunchedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceSubnetId` <a name="PutResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId"></a>

```go
func PutResourceAwsEc2InstanceSubnetId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceType` <a name="PutResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType"></a>

```go
func PutResourceAwsEc2InstanceType(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsEc2InstanceVpcId` <a name="PutResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId"></a>

```go
func PutResourceAwsEc2InstanceVpcId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsIamAccessKeyCreatedAt` <a name="PutResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt"></a>

```go
func PutResourceAwsIamAccessKeyCreatedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsIamAccessKeyPrincipalName` <a name="PutResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName"></a>

```go
func PutResourceAwsIamAccessKeyPrincipalName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsIamAccessKeyStatus` <a name="PutResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus"></a>

```go
func PutResourceAwsIamAccessKeyStatus(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsIamAccessKeyUserName` <a name="PutResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName"></a>

```go
func PutResourceAwsIamAccessKeyUserName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsIamUserUserName` <a name="PutResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName"></a>

```go
func PutResourceAwsIamUserUserName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsS3BucketOwnerId` <a name="PutResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId"></a>

```go
func PutResourceAwsS3BucketOwnerId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceAwsS3BucketOwnerName` <a name="PutResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName"></a>

```go
func PutResourceAwsS3BucketOwnerName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceContainerImageId` <a name="PutResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId"></a>

```go
func PutResourceContainerImageId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceContainerImageName` <a name="PutResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName"></a>

```go
func PutResourceContainerImageName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceContainerLaunchedAt` <a name="PutResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt"></a>

```go
func PutResourceContainerLaunchedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceContainerName` <a name="PutResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName"></a>

```go
func PutResourceContainerName(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceDetailsOther` <a name="PutResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther"></a>

```go
func PutResourceDetailsOther(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceId` <a name="PutResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId"></a>

```go
func PutResourceId(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourcePartition` <a name="PutResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition"></a>

```go
func PutResourcePartition(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceRegion` <a name="PutResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion"></a>

```go
func PutResourceRegion(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceTags` <a name="PutResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags"></a>

```go
func PutResourceTags(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags.parameter.value"></a>

- *Type:* interface{}

---

##### `PutResourceType` <a name="PutResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType"></a>

```go
func PutResourceType(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType.parameter.value"></a>

- *Type:* interface{}

---

##### `PutSample` <a name="PutSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample"></a>

```go
func PutSample(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample.parameter.value"></a>

- *Type:* interface{}

---

##### `PutSeverityLabel` <a name="PutSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel"></a>

```go
func PutSeverityLabel(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel.parameter.value"></a>

- *Type:* interface{}

---

##### `PutSeverityNormalized` <a name="PutSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized"></a>

```go
func PutSeverityNormalized(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized.parameter.value"></a>

- *Type:* interface{}

---

##### `PutSeverityProduct` <a name="PutSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct"></a>

```go
func PutSeverityProduct(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct.parameter.value"></a>

- *Type:* interface{}

---

##### `PutSourceUrl` <a name="PutSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl"></a>

```go
func PutSourceUrl(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl.parameter.value"></a>

- *Type:* interface{}

---

##### `PutThreatIntelIndicatorCategory` <a name="PutThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory"></a>

```go
func PutThreatIntelIndicatorCategory(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory.parameter.value"></a>

- *Type:* interface{}

---

##### `PutThreatIntelIndicatorLastObservedAt` <a name="PutThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt"></a>

```go
func PutThreatIntelIndicatorLastObservedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutThreatIntelIndicatorSource` <a name="PutThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource"></a>

```go
func PutThreatIntelIndicatorSource(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource.parameter.value"></a>

- *Type:* interface{}

---

##### `PutThreatIntelIndicatorSourceUrl` <a name="PutThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl"></a>

```go
func PutThreatIntelIndicatorSourceUrl(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl.parameter.value"></a>

- *Type:* interface{}

---

##### `PutThreatIntelIndicatorType` <a name="PutThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType"></a>

```go
func PutThreatIntelIndicatorType(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType.parameter.value"></a>

- *Type:* interface{}

---

##### `PutThreatIntelIndicatorValue` <a name="PutThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue"></a>

```go
func PutThreatIntelIndicatorValue(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue.parameter.value"></a>

- *Type:* interface{}

---

##### `PutTitle` <a name="PutTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle"></a>

```go
func PutTitle(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle.parameter.value"></a>

- *Type:* interface{}

---

##### `PutType` <a name="PutType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType"></a>

```go
func PutType(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType.parameter.value"></a>

- *Type:* interface{}

---

##### `PutUpdatedAt` <a name="PutUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt"></a>

```go
func PutUpdatedAt(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt.parameter.value"></a>

- *Type:* interface{}

---

##### `PutUserDefinedFields` <a name="PutUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields"></a>

```go
func PutUserDefinedFields(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields.parameter.value"></a>

- *Type:* interface{}

---

##### `PutVerificationState` <a name="PutVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState"></a>

```go
func PutVerificationState(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState.parameter.value"></a>

- *Type:* interface{}

---

##### `PutVulnerabilitiesExploitAvailable` <a name="PutVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable"></a>

```go
func PutVulnerabilitiesExploitAvailable(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable.parameter.value"></a>

- *Type:* interface{}

---

##### `PutVulnerabilitiesFixAvailable` <a name="PutVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable"></a>

```go
func PutVulnerabilitiesFixAvailable(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable.parameter.value"></a>

- *Type:* interface{}

---

##### `PutWorkflowState` <a name="PutWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState"></a>

```go
func PutWorkflowState(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState.parameter.value"></a>

- *Type:* interface{}

---

##### `PutWorkflowStatus` <a name="PutWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus"></a>

```go
func PutWorkflowStatus(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetAwsAccountId` <a name="ResetAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId"></a>

```go
func ResetAwsAccountId()
```

##### `ResetAwsAccountName` <a name="ResetAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName"></a>

```go
func ResetAwsAccountName()
```

##### `ResetCompanyName` <a name="ResetCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName"></a>

```go
func ResetCompanyName()
```

##### `ResetComplianceAssociatedStandardsId` <a name="ResetComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId"></a>

```go
func ResetComplianceAssociatedStandardsId()
```

##### `ResetComplianceSecurityControlId` <a name="ResetComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId"></a>

```go
func ResetComplianceSecurityControlId()
```

##### `ResetComplianceSecurityControlParametersName` <a name="ResetComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName"></a>

```go
func ResetComplianceSecurityControlParametersName()
```

##### `ResetComplianceSecurityControlParametersValue` <a name="ResetComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue"></a>

```go
func ResetComplianceSecurityControlParametersValue()
```

##### `ResetComplianceStatus` <a name="ResetComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus"></a>

```go
func ResetComplianceStatus()
```

##### `ResetConfidence` <a name="ResetConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence"></a>

```go
func ResetConfidence()
```

##### `ResetCreatedAt` <a name="ResetCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt"></a>

```go
func ResetCreatedAt()
```

##### `ResetCriticality` <a name="ResetCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality"></a>

```go
func ResetCriticality()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription"></a>

```go
func ResetDescription()
```

##### `ResetFindingProviderFieldsConfidence` <a name="ResetFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence"></a>

```go
func ResetFindingProviderFieldsConfidence()
```

##### `ResetFindingProviderFieldsCriticality` <a name="ResetFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality"></a>

```go
func ResetFindingProviderFieldsCriticality()
```

##### `ResetFindingProviderFieldsRelatedFindingsId` <a name="ResetFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId"></a>

```go
func ResetFindingProviderFieldsRelatedFindingsId()
```

##### `ResetFindingProviderFieldsRelatedFindingsProductArn` <a name="ResetFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn"></a>

```go
func ResetFindingProviderFieldsRelatedFindingsProductArn()
```

##### `ResetFindingProviderFieldsSeverityLabel` <a name="ResetFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel"></a>

```go
func ResetFindingProviderFieldsSeverityLabel()
```

##### `ResetFindingProviderFieldsSeverityOriginal` <a name="ResetFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal"></a>

```go
func ResetFindingProviderFieldsSeverityOriginal()
```

##### `ResetFindingProviderFieldsTypes` <a name="ResetFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes"></a>

```go
func ResetFindingProviderFieldsTypes()
```

##### `ResetFirstObservedAt` <a name="ResetFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt"></a>

```go
func ResetFirstObservedAt()
```

##### `ResetGeneratorId` <a name="ResetGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId"></a>

```go
func ResetGeneratorId()
```

##### `ResetId` <a name="ResetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId"></a>

```go
func ResetId()
```

##### `ResetKeyword` <a name="ResetKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword"></a>

```go
func ResetKeyword()
```

##### `ResetLastObservedAt` <a name="ResetLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt"></a>

```go
func ResetLastObservedAt()
```

##### `ResetMalwareName` <a name="ResetMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName"></a>

```go
func ResetMalwareName()
```

##### `ResetMalwarePath` <a name="ResetMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath"></a>

```go
func ResetMalwarePath()
```

##### `ResetMalwareState` <a name="ResetMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState"></a>

```go
func ResetMalwareState()
```

##### `ResetMalwareType` <a name="ResetMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType"></a>

```go
func ResetMalwareType()
```

##### `ResetNetworkDestinationDomain` <a name="ResetNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain"></a>

```go
func ResetNetworkDestinationDomain()
```

##### `ResetNetworkDestinationIpV4` <a name="ResetNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV4"></a>

```go
func ResetNetworkDestinationIpV4()
```

##### `ResetNetworkDestinationIpV6` <a name="ResetNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV6"></a>

```go
func ResetNetworkDestinationIpV6()
```

##### `ResetNetworkDestinationPort` <a name="ResetNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort"></a>

```go
func ResetNetworkDestinationPort()
```

##### `ResetNetworkDirection` <a name="ResetNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection"></a>

```go
func ResetNetworkDirection()
```

##### `ResetNetworkProtocol` <a name="ResetNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol"></a>

```go
func ResetNetworkProtocol()
```

##### `ResetNetworkSourceDomain` <a name="ResetNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain"></a>

```go
func ResetNetworkSourceDomain()
```

##### `ResetNetworkSourceIpV4` <a name="ResetNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV4"></a>

```go
func ResetNetworkSourceIpV4()
```

##### `ResetNetworkSourceIpV6` <a name="ResetNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV6"></a>

```go
func ResetNetworkSourceIpV6()
```

##### `ResetNetworkSourceMac` <a name="ResetNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac"></a>

```go
func ResetNetworkSourceMac()
```

##### `ResetNetworkSourcePort` <a name="ResetNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort"></a>

```go
func ResetNetworkSourcePort()
```

##### `ResetNoteText` <a name="ResetNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText"></a>

```go
func ResetNoteText()
```

##### `ResetNoteUpdatedAt` <a name="ResetNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt"></a>

```go
func ResetNoteUpdatedAt()
```

##### `ResetNoteUpdatedBy` <a name="ResetNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy"></a>

```go
func ResetNoteUpdatedBy()
```

##### `ResetProcessLaunchedAt` <a name="ResetProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt"></a>

```go
func ResetProcessLaunchedAt()
```

##### `ResetProcessName` <a name="ResetProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName"></a>

```go
func ResetProcessName()
```

##### `ResetProcessParentPid` <a name="ResetProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid"></a>

```go
func ResetProcessParentPid()
```

##### `ResetProcessPath` <a name="ResetProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath"></a>

```go
func ResetProcessPath()
```

##### `ResetProcessPid` <a name="ResetProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid"></a>

```go
func ResetProcessPid()
```

##### `ResetProcessTerminatedAt` <a name="ResetProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt"></a>

```go
func ResetProcessTerminatedAt()
```

##### `ResetProductArn` <a name="ResetProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn"></a>

```go
func ResetProductArn()
```

##### `ResetProductFields` <a name="ResetProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields"></a>

```go
func ResetProductFields()
```

##### `ResetProductName` <a name="ResetProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName"></a>

```go
func ResetProductName()
```

##### `ResetRecommendationText` <a name="ResetRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText"></a>

```go
func ResetRecommendationText()
```

##### `ResetRecordState` <a name="ResetRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState"></a>

```go
func ResetRecordState()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRegion"></a>

```go
func ResetRegion()
```

##### `ResetRelatedFindingsId` <a name="ResetRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId"></a>

```go
func ResetRelatedFindingsId()
```

##### `ResetRelatedFindingsProductArn` <a name="ResetRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn"></a>

```go
func ResetRelatedFindingsProductArn()
```

##### `ResetResourceApplicationArn` <a name="ResetResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationArn"></a>

```go
func ResetResourceApplicationArn()
```

##### `ResetResourceApplicationName` <a name="ResetResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationName"></a>

```go
func ResetResourceApplicationName()
```

##### `ResetResourceAwsEc2InstanceIamInstanceProfileArn` <a name="ResetResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```go
func ResetResourceAwsEc2InstanceIamInstanceProfileArn()
```

##### `ResetResourceAwsEc2InstanceImageId` <a name="ResetResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId"></a>

```go
func ResetResourceAwsEc2InstanceImageId()
```

##### `ResetResourceAwsEc2InstanceIpV4Addresses` <a name="ResetResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV4Addresses"></a>

```go
func ResetResourceAwsEc2InstanceIpV4Addresses()
```

##### `ResetResourceAwsEc2InstanceIpV6Addresses` <a name="ResetResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV6Addresses"></a>

```go
func ResetResourceAwsEc2InstanceIpV6Addresses()
```

##### `ResetResourceAwsEc2InstanceKeyName` <a name="ResetResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName"></a>

```go
func ResetResourceAwsEc2InstanceKeyName()
```

##### `ResetResourceAwsEc2InstanceLaunchedAt` <a name="ResetResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt"></a>

```go
func ResetResourceAwsEc2InstanceLaunchedAt()
```

##### `ResetResourceAwsEc2InstanceSubnetId` <a name="ResetResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId"></a>

```go
func ResetResourceAwsEc2InstanceSubnetId()
```

##### `ResetResourceAwsEc2InstanceType` <a name="ResetResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType"></a>

```go
func ResetResourceAwsEc2InstanceType()
```

##### `ResetResourceAwsEc2InstanceVpcId` <a name="ResetResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId"></a>

```go
func ResetResourceAwsEc2InstanceVpcId()
```

##### `ResetResourceAwsIamAccessKeyCreatedAt` <a name="ResetResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt"></a>

```go
func ResetResourceAwsIamAccessKeyCreatedAt()
```

##### `ResetResourceAwsIamAccessKeyPrincipalName` <a name="ResetResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyPrincipalName"></a>

```go
func ResetResourceAwsIamAccessKeyPrincipalName()
```

##### `ResetResourceAwsIamAccessKeyStatus` <a name="ResetResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus"></a>

```go
func ResetResourceAwsIamAccessKeyStatus()
```

##### `ResetResourceAwsIamAccessKeyUserName` <a name="ResetResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName"></a>

```go
func ResetResourceAwsIamAccessKeyUserName()
```

##### `ResetResourceAwsIamUserUserName` <a name="ResetResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamUserUserName"></a>

```go
func ResetResourceAwsIamUserUserName()
```

##### `ResetResourceAwsS3BucketOwnerId` <a name="ResetResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId"></a>

```go
func ResetResourceAwsS3BucketOwnerId()
```

##### `ResetResourceAwsS3BucketOwnerName` <a name="ResetResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName"></a>

```go
func ResetResourceAwsS3BucketOwnerName()
```

##### `ResetResourceContainerImageId` <a name="ResetResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId"></a>

```go
func ResetResourceContainerImageId()
```

##### `ResetResourceContainerImageName` <a name="ResetResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName"></a>

```go
func ResetResourceContainerImageName()
```

##### `ResetResourceContainerLaunchedAt` <a name="ResetResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt"></a>

```go
func ResetResourceContainerLaunchedAt()
```

##### `ResetResourceContainerName` <a name="ResetResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName"></a>

```go
func ResetResourceContainerName()
```

##### `ResetResourceDetailsOther` <a name="ResetResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther"></a>

```go
func ResetResourceDetailsOther()
```

##### `ResetResourceId` <a name="ResetResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId"></a>

```go
func ResetResourceId()
```

##### `ResetResourcePartition` <a name="ResetResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition"></a>

```go
func ResetResourcePartition()
```

##### `ResetResourceRegion` <a name="ResetResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion"></a>

```go
func ResetResourceRegion()
```

##### `ResetResourceTags` <a name="ResetResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags"></a>

```go
func ResetResourceTags()
```

##### `ResetResourceType` <a name="ResetResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType"></a>

```go
func ResetResourceType()
```

##### `ResetSample` <a name="ResetSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSample"></a>

```go
func ResetSample()
```

##### `ResetSeverityLabel` <a name="ResetSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel"></a>

```go
func ResetSeverityLabel()
```

##### `ResetSeverityNormalized` <a name="ResetSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityNormalized"></a>

```go
func ResetSeverityNormalized()
```

##### `ResetSeverityProduct` <a name="ResetSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityProduct"></a>

```go
func ResetSeverityProduct()
```

##### `ResetSourceUrl` <a name="ResetSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl"></a>

```go
func ResetSourceUrl()
```

##### `ResetThreatIntelIndicatorCategory` <a name="ResetThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory"></a>

```go
func ResetThreatIntelIndicatorCategory()
```

##### `ResetThreatIntelIndicatorLastObservedAt` <a name="ResetThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt"></a>

```go
func ResetThreatIntelIndicatorLastObservedAt()
```

##### `ResetThreatIntelIndicatorSource` <a name="ResetThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource"></a>

```go
func ResetThreatIntelIndicatorSource()
```

##### `ResetThreatIntelIndicatorSourceUrl` <a name="ResetThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl"></a>

```go
func ResetThreatIntelIndicatorSourceUrl()
```

##### `ResetThreatIntelIndicatorType` <a name="ResetThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType"></a>

```go
func ResetThreatIntelIndicatorType()
```

##### `ResetThreatIntelIndicatorValue` <a name="ResetThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue"></a>

```go
func ResetThreatIntelIndicatorValue()
```

##### `ResetTitle` <a name="ResetTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle"></a>

```go
func ResetTitle()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType"></a>

```go
func ResetType()
```

##### `ResetUpdatedAt` <a name="ResetUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt"></a>

```go
func ResetUpdatedAt()
```

##### `ResetUserDefinedFields` <a name="ResetUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedFields"></a>

```go
func ResetUserDefinedFields()
```

##### `ResetVerificationState` <a name="ResetVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState"></a>

```go
func ResetVerificationState()
```

##### `ResetVulnerabilitiesExploitAvailable` <a name="ResetVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesExploitAvailable"></a>

```go
func ResetVulnerabilitiesExploitAvailable()
```

##### `ResetVulnerabilitiesFixAvailable` <a name="ResetVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesFixAvailable"></a>

```go
func ResetVulnerabilitiesFixAvailable()
```

##### `ResetWorkflowState` <a name="ResetWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowState"></a>

```go
func ResetWorkflowState()
```

##### `ResetWorkflowStatus` <a name="ResetWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus"></a>

```go
func ResetWorkflowStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId">AwsAccountId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName">AwsAccountName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName">CompanyName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId">ComplianceAssociatedStandardsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId">ComplianceSecurityControlId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName">ComplianceSecurityControlParametersName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue">ComplianceSecurityControlParametersValue</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus">ComplianceStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence">Confidence</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt">CreatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality">Criticality</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description">Description</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence">FindingProviderFieldsConfidence</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality">FindingProviderFieldsCriticality</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId">FindingProviderFieldsRelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn">FindingProviderFieldsRelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel">FindingProviderFieldsSeverityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal">FindingProviderFieldsSeverityOriginal</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes">FindingProviderFieldsTypes</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt">FirstObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId">GeneratorId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id">Id</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword">Keyword</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt">LastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName">MalwareName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath">MalwarePath</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState">MalwareState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType">MalwareType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain">NetworkDestinationDomain</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4">NetworkDestinationIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6">NetworkDestinationIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort">NetworkDestinationPort</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection">NetworkDirection</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol">NetworkProtocol</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain">NetworkSourceDomain</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4">NetworkSourceIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6">NetworkSourceIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac">NetworkSourceMac</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort">NetworkSourcePort</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText">NoteText</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt">NoteUpdatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy">NoteUpdatedBy</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt">ProcessLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName">ProcessName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid">ProcessParentPid</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath">ProcessPath</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid">ProcessPid</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt">ProcessTerminatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn">ProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields">ProductFields</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName">ProductName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText">RecommendationText</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState">RecordState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.region">Region</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId">RelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn">RelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArn">ResourceApplicationArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationName">ResourceApplicationName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn">ResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId">ResourceAwsEc2InstanceImageId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses">ResourceAwsEc2InstanceIpV4Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses">ResourceAwsEc2InstanceIpV6Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName">ResourceAwsEc2InstanceKeyName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt">ResourceAwsEc2InstanceLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId">ResourceAwsEc2InstanceSubnetId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType">ResourceAwsEc2InstanceType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId">ResourceAwsEc2InstanceVpcId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt">ResourceAwsIamAccessKeyCreatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName">ResourceAwsIamAccessKeyPrincipalName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus">ResourceAwsIamAccessKeyStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName">ResourceAwsIamAccessKeyUserName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName">ResourceAwsIamUserUserName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId">ResourceAwsS3BucketOwnerId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName">ResourceAwsS3BucketOwnerName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId">ResourceContainerImageId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName">ResourceContainerImageName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt">ResourceContainerLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName">ResourceContainerName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther">ResourceDetailsOther</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId">ResourceId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition">ResourcePartition</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion">ResourceRegion</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags">ResourceTags</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType">ResourceType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sample">Sample</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList">SecurityhubInsightFiltersSampleList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel">SeverityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalized">SeverityNormalized</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProduct">SeverityProduct</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl">SourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory">ThreatIntelIndicatorCategory</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt">ThreatIntelIndicatorLastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource">ThreatIntelIndicatorSource</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl">ThreatIntelIndicatorSourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType">ThreatIntelIndicatorType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue">ThreatIntelIndicatorValue</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title">Title</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type">Type</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt">UpdatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFields">UserDefinedFields</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState">VerificationState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable">VulnerabilitiesExploitAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable">VulnerabilitiesFixAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowState">WorkflowState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus">WorkflowStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput">AwsAccountIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput">AwsAccountNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput">CompanyNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput">ComplianceAssociatedStandardsIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput">ComplianceSecurityControlIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput">ComplianceSecurityControlParametersNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput">ComplianceSecurityControlParametersValueInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput">ComplianceStatusInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput">ConfidenceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput">CreatedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput">CriticalityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput">DescriptionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput">FindingProviderFieldsConfidenceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput">FindingProviderFieldsCriticalityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput">FindingProviderFieldsRelatedFindingsIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput">FindingProviderFieldsRelatedFindingsProductArnInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput">FindingProviderFieldsSeverityLabelInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput">FindingProviderFieldsSeverityOriginalInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput">FindingProviderFieldsTypesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput">FirstObservedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput">GeneratorIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput">IdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput">KeywordInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput">LastObservedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput">MalwareNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput">MalwarePathInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput">MalwareStateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput">MalwareTypeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput">NetworkDestinationDomainInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4Input">NetworkDestinationIpV4Input</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6Input">NetworkDestinationIpV6Input</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput">NetworkDestinationPortInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput">NetworkDirectionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput">NetworkProtocolInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput">NetworkSourceDomainInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4Input">NetworkSourceIpV4Input</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6Input">NetworkSourceIpV6Input</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput">NetworkSourceMacInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput">NetworkSourcePortInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput">NoteTextInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput">NoteUpdatedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput">NoteUpdatedByInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput">ProcessLaunchedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput">ProcessNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput">ProcessParentPidInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput">ProcessPathInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput">ProcessPidInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput">ProcessTerminatedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput">ProductArnInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput">ProductFieldsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput">ProductNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput">RecommendationTextInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput">RecordStateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.regionInput">RegionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput">RelatedFindingsIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput">RelatedFindingsProductArnInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArnInput">ResourceApplicationArnInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationNameInput">ResourceApplicationNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput">ResourceAwsEc2InstanceIamInstanceProfileArnInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput">ResourceAwsEc2InstanceImageIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4AddressesInput">ResourceAwsEc2InstanceIpV4AddressesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6AddressesInput">ResourceAwsEc2InstanceIpV6AddressesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput">ResourceAwsEc2InstanceKeyNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput">ResourceAwsEc2InstanceLaunchedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput">ResourceAwsEc2InstanceSubnetIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput">ResourceAwsEc2InstanceTypeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput">ResourceAwsEc2InstanceVpcIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput">ResourceAwsIamAccessKeyCreatedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalNameInput">ResourceAwsIamAccessKeyPrincipalNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput">ResourceAwsIamAccessKeyStatusInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput">ResourceAwsIamAccessKeyUserNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserNameInput">ResourceAwsIamUserUserNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput">ResourceAwsS3BucketOwnerIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput">ResourceAwsS3BucketOwnerNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput">ResourceContainerImageIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput">ResourceContainerImageNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput">ResourceContainerLaunchedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput">ResourceContainerNameInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput">ResourceDetailsOtherInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput">ResourceIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput">ResourcePartitionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput">ResourceRegionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput">ResourceTagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput">ResourceTypeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sampleInput">SampleInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput">SeverityLabelInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalizedInput">SeverityNormalizedInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProductInput">SeverityProductInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput">SourceUrlInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput">ThreatIntelIndicatorCategoryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput">ThreatIntelIndicatorLastObservedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput">ThreatIntelIndicatorSourceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput">ThreatIntelIndicatorSourceUrlInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput">ThreatIntelIndicatorTypeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput">ThreatIntelIndicatorValueInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput">TitleInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput">TypeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput">UpdatedAtInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFieldsInput">UserDefinedFieldsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput">VerificationStateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailableInput">VulnerabilitiesExploitAvailableInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailableInput">VulnerabilitiesFixAvailableInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStateInput">WorkflowStateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput">WorkflowStatusInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AwsAccountId`<sup>Required</sup> <a name="AwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId"></a>

```go
func AwsAccountId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `AwsAccountName`<sup>Required</sup> <a name="AwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName"></a>

```go
func AwsAccountName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `CompanyName`<sup>Required</sup> <a name="CompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName"></a>

```go
func CompanyName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceAssociatedStandardsId`<sup>Required</sup> <a name="ComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId"></a>

```go
func ComplianceAssociatedStandardsId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlId`<sup>Required</sup> <a name="ComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId"></a>

```go
func ComplianceSecurityControlId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlParametersName`<sup>Required</sup> <a name="ComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName"></a>

```go
func ComplianceSecurityControlParametersName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlParametersValue`<sup>Required</sup> <a name="ComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue"></a>

```go
func ComplianceSecurityControlParametersValue() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ComplianceStatus`<sup>Required</sup> <a name="ComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus"></a>

```go
func ComplianceStatus() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Confidence`<sup>Required</sup> <a name="Confidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence"></a>

```go
func Confidence() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt"></a>

```go
func CreatedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `Criticality`<sup>Required</sup> <a name="Criticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality"></a>

```go
func Criticality() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description"></a>

```go
func Description() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsConfidence`<sup>Required</sup> <a name="FindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence"></a>

```go
func FindingProviderFieldsConfidence() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `FindingProviderFieldsCriticality`<sup>Required</sup> <a name="FindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality"></a>

```go
func FindingProviderFieldsCriticality() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `FindingProviderFieldsRelatedFindingsId`<sup>Required</sup> <a name="FindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId"></a>

```go
func FindingProviderFieldsRelatedFindingsId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsRelatedFindingsProductArn`<sup>Required</sup> <a name="FindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```go
func FindingProviderFieldsRelatedFindingsProductArn() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsSeverityLabel`<sup>Required</sup> <a name="FindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel"></a>

```go
func FindingProviderFieldsSeverityLabel() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsSeverityOriginal`<sup>Required</sup> <a name="FindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal"></a>

```go
func FindingProviderFieldsSeverityOriginal() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsTypes`<sup>Required</sup> <a name="FindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes"></a>

```go
func FindingProviderFieldsTypes() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `FirstObservedAt`<sup>Required</sup> <a name="FirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt"></a>

```go
func FirstObservedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `GeneratorId`<sup>Required</sup> <a name="GeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId"></a>

```go
func GeneratorId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id"></a>

```go
func Id() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Keyword`<sup>Required</sup> <a name="Keyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword"></a>

```go
func Keyword() SecurityhubInsightFiltersKeywordList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a>

---

##### `LastObservedAt`<sup>Required</sup> <a name="LastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt"></a>

```go
func LastObservedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `MalwareName`<sup>Required</sup> <a name="MalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName"></a>

```go
func MalwareName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `MalwarePath`<sup>Required</sup> <a name="MalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath"></a>

```go
func MalwarePath() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `MalwareState`<sup>Required</sup> <a name="MalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState"></a>

```go
func MalwareState() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `MalwareType`<sup>Required</sup> <a name="MalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType"></a>

```go
func MalwareType() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkDestinationDomain`<sup>Required</sup> <a name="NetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain"></a>

```go
func NetworkDestinationDomain() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkDestinationIpV4`<sup>Required</sup> <a name="NetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4"></a>

```go
func NetworkDestinationIpV4() SecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkDestinationIpV6`<sup>Required</sup> <a name="NetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6"></a>

```go
func NetworkDestinationIpV6() SecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkDestinationPort`<sup>Required</sup> <a name="NetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort"></a>

```go
func NetworkDestinationPort() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `NetworkDirection`<sup>Required</sup> <a name="NetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection"></a>

```go
func NetworkDirection() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkProtocol`<sup>Required</sup> <a name="NetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol"></a>

```go
func NetworkProtocol() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourceDomain`<sup>Required</sup> <a name="NetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain"></a>

```go
func NetworkSourceDomain() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourceIpV4`<sup>Required</sup> <a name="NetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4"></a>

```go
func NetworkSourceIpV4() SecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkSourceIpV6`<sup>Required</sup> <a name="NetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6"></a>

```go
func NetworkSourceIpV6() SecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkSourceMac`<sup>Required</sup> <a name="NetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac"></a>

```go
func NetworkSourceMac() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourcePort`<sup>Required</sup> <a name="NetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort"></a>

```go
func NetworkSourcePort() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `NoteText`<sup>Required</sup> <a name="NoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText"></a>

```go
func NoteText() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `NoteUpdatedAt`<sup>Required</sup> <a name="NoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt"></a>

```go
func NoteUpdatedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `NoteUpdatedBy`<sup>Required</sup> <a name="NoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy"></a>

```go
func NoteUpdatedBy() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ProcessLaunchedAt`<sup>Required</sup> <a name="ProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt"></a>

```go
func ProcessLaunchedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ProcessName`<sup>Required</sup> <a name="ProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName"></a>

```go
func ProcessName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ProcessParentPid`<sup>Required</sup> <a name="ProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid"></a>

```go
func ProcessParentPid() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `ProcessPath`<sup>Required</sup> <a name="ProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath"></a>

```go
func ProcessPath() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ProcessPid`<sup>Required</sup> <a name="ProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid"></a>

```go
func ProcessPid() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `ProcessTerminatedAt`<sup>Required</sup> <a name="ProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt"></a>

```go
func ProcessTerminatedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ProductArn`<sup>Required</sup> <a name="ProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn"></a>

```go
func ProductArn() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ProductFields`<sup>Required</sup> <a name="ProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields"></a>

```go
func ProductFields() SecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `ProductName`<sup>Required</sup> <a name="ProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName"></a>

```go
func ProductName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `RecommendationText`<sup>Required</sup> <a name="RecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText"></a>

```go
func RecommendationText() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `RecordState`<sup>Required</sup> <a name="RecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState"></a>

```go
func RecordState() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.region"></a>

```go
func Region() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `RelatedFindingsId`<sup>Required</sup> <a name="RelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId"></a>

```go
func RelatedFindingsId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `RelatedFindingsProductArn`<sup>Required</sup> <a name="RelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn"></a>

```go
func RelatedFindingsProductArn() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceApplicationArn`<sup>Required</sup> <a name="ResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArn"></a>

```go
func ResourceApplicationArn() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceApplicationName`<sup>Required</sup> <a name="ResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationName"></a>

```go
func ResourceApplicationName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceIamInstanceProfileArn`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```go
func ResourceAwsEc2InstanceIamInstanceProfileArn() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceImageId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId"></a>

```go
func ResourceAwsEc2InstanceImageId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceIpV4Addresses`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses"></a>

```go
func ResourceAwsEc2InstanceIpV4Addresses() SecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `ResourceAwsEc2InstanceIpV6Addresses`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses"></a>

```go
func ResourceAwsEc2InstanceIpV6Addresses() SecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `ResourceAwsEc2InstanceKeyName`<sup>Required</sup> <a name="ResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName"></a>

```go
func ResourceAwsEc2InstanceKeyName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceLaunchedAt`<sup>Required</sup> <a name="ResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt"></a>

```go
func ResourceAwsEc2InstanceLaunchedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceAwsEc2InstanceSubnetId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId"></a>

```go
func ResourceAwsEc2InstanceSubnetId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceType`<sup>Required</sup> <a name="ResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType"></a>

```go
func ResourceAwsEc2InstanceType() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceVpcId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId"></a>

```go
func ResourceAwsEc2InstanceVpcId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyCreatedAt`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt"></a>

```go
func ResourceAwsIamAccessKeyCreatedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceAwsIamAccessKeyPrincipalName`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName"></a>

```go
func ResourceAwsIamAccessKeyPrincipalName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyStatus`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus"></a>

```go
func ResourceAwsIamAccessKeyStatus() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyUserName`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName"></a>

```go
func ResourceAwsIamAccessKeyUserName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamUserUserName`<sup>Required</sup> <a name="ResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName"></a>

```go
func ResourceAwsIamUserUserName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsS3BucketOwnerId`<sup>Required</sup> <a name="ResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId"></a>

```go
func ResourceAwsS3BucketOwnerId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsS3BucketOwnerName`<sup>Required</sup> <a name="ResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName"></a>

```go
func ResourceAwsS3BucketOwnerName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerImageId`<sup>Required</sup> <a name="ResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId"></a>

```go
func ResourceContainerImageId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerImageName`<sup>Required</sup> <a name="ResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName"></a>

```go
func ResourceContainerImageName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerLaunchedAt`<sup>Required</sup> <a name="ResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt"></a>

```go
func ResourceContainerLaunchedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceContainerName`<sup>Required</sup> <a name="ResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName"></a>

```go
func ResourceContainerName() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceDetailsOther`<sup>Required</sup> <a name="ResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther"></a>

```go
func ResourceDetailsOther() SecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `ResourceId`<sup>Required</sup> <a name="ResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId"></a>

```go
func ResourceId() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourcePartition`<sup>Required</sup> <a name="ResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition"></a>

```go
func ResourcePartition() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceRegion`<sup>Required</sup> <a name="ResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion"></a>

```go
func ResourceRegion() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ResourceTags`<sup>Required</sup> <a name="ResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags"></a>

```go
func ResourceTags() SecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `ResourceType`<sup>Required</sup> <a name="ResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType"></a>

```go
func ResourceType() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Sample`<sup>Required</sup> <a name="Sample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sample"></a>

```go
func Sample() SecurityhubInsightFiltersSampleList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList">SecurityhubInsightFiltersSampleList</a>

---

##### `SeverityLabel`<sup>Required</sup> <a name="SeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel"></a>

```go
func SeverityLabel() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `SeverityNormalized`<sup>Required</sup> <a name="SeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalized"></a>

```go
func SeverityNormalized() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `SeverityProduct`<sup>Required</sup> <a name="SeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProduct"></a>

```go
func SeverityProduct() SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `SourceUrl`<sup>Required</sup> <a name="SourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl"></a>

```go
func SourceUrl() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorCategory`<sup>Required</sup> <a name="ThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory"></a>

```go
func ThreatIntelIndicatorCategory() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorLastObservedAt`<sup>Required</sup> <a name="ThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt"></a>

```go
func ThreatIntelIndicatorLastObservedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `ThreatIntelIndicatorSource`<sup>Required</sup> <a name="ThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource"></a>

```go
func ThreatIntelIndicatorSource() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorSourceUrl`<sup>Required</sup> <a name="ThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl"></a>

```go
func ThreatIntelIndicatorSourceUrl() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorType`<sup>Required</sup> <a name="ThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType"></a>

```go
func ThreatIntelIndicatorType() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorValue`<sup>Required</sup> <a name="ThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue"></a>

```go
func ThreatIntelIndicatorValue() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Title`<sup>Required</sup> <a name="Title" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title"></a>

```go
func Title() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type"></a>

```go
func Type() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `UserDefinedFields`<sup>Required</sup> <a name="UserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFields"></a>

```go
func UserDefinedFields() SecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `VerificationState`<sup>Required</sup> <a name="VerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState"></a>

```go
func VerificationState() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `VulnerabilitiesExploitAvailable`<sup>Required</sup> <a name="VulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable"></a>

```go
func VulnerabilitiesExploitAvailable() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `VulnerabilitiesFixAvailable`<sup>Required</sup> <a name="VulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable"></a>

```go
func VulnerabilitiesFixAvailable() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `WorkflowState`<sup>Required</sup> <a name="WorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowState"></a>

```go
func WorkflowState() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `WorkflowStatus`<sup>Required</sup> <a name="WorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus"></a>

```go
func WorkflowStatus() SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `AwsAccountIdInput`<sup>Optional</sup> <a name="AwsAccountIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput"></a>

```go
func AwsAccountIdInput() interface{}
```

- *Type:* interface{}

---

##### `AwsAccountNameInput`<sup>Optional</sup> <a name="AwsAccountNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput"></a>

```go
func AwsAccountNameInput() interface{}
```

- *Type:* interface{}

---

##### `CompanyNameInput`<sup>Optional</sup> <a name="CompanyNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput"></a>

```go
func CompanyNameInput() interface{}
```

- *Type:* interface{}

---

##### `ComplianceAssociatedStandardsIdInput`<sup>Optional</sup> <a name="ComplianceAssociatedStandardsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput"></a>

```go
func ComplianceAssociatedStandardsIdInput() interface{}
```

- *Type:* interface{}

---

##### `ComplianceSecurityControlIdInput`<sup>Optional</sup> <a name="ComplianceSecurityControlIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput"></a>

```go
func ComplianceSecurityControlIdInput() interface{}
```

- *Type:* interface{}

---

##### `ComplianceSecurityControlParametersNameInput`<sup>Optional</sup> <a name="ComplianceSecurityControlParametersNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput"></a>

```go
func ComplianceSecurityControlParametersNameInput() interface{}
```

- *Type:* interface{}

---

##### `ComplianceSecurityControlParametersValueInput`<sup>Optional</sup> <a name="ComplianceSecurityControlParametersValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput"></a>

```go
func ComplianceSecurityControlParametersValueInput() interface{}
```

- *Type:* interface{}

---

##### `ComplianceStatusInput`<sup>Optional</sup> <a name="ComplianceStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput"></a>

```go
func ComplianceStatusInput() interface{}
```

- *Type:* interface{}

---

##### `ConfidenceInput`<sup>Optional</sup> <a name="ConfidenceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput"></a>

```go
func ConfidenceInput() interface{}
```

- *Type:* interface{}

---

##### `CreatedAtInput`<sup>Optional</sup> <a name="CreatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput"></a>

```go
func CreatedAtInput() interface{}
```

- *Type:* interface{}

---

##### `CriticalityInput`<sup>Optional</sup> <a name="CriticalityInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput"></a>

```go
func CriticalityInput() interface{}
```

- *Type:* interface{}

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput"></a>

```go
func DescriptionInput() interface{}
```

- *Type:* interface{}

---

##### `FindingProviderFieldsConfidenceInput`<sup>Optional</sup> <a name="FindingProviderFieldsConfidenceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput"></a>

```go
func FindingProviderFieldsConfidenceInput() interface{}
```

- *Type:* interface{}

---

##### `FindingProviderFieldsCriticalityInput`<sup>Optional</sup> <a name="FindingProviderFieldsCriticalityInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput"></a>

```go
func FindingProviderFieldsCriticalityInput() interface{}
```

- *Type:* interface{}

---

##### `FindingProviderFieldsRelatedFindingsIdInput`<sup>Optional</sup> <a name="FindingProviderFieldsRelatedFindingsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput"></a>

```go
func FindingProviderFieldsRelatedFindingsIdInput() interface{}
```

- *Type:* interface{}

---

##### `FindingProviderFieldsRelatedFindingsProductArnInput`<sup>Optional</sup> <a name="FindingProviderFieldsRelatedFindingsProductArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput"></a>

```go
func FindingProviderFieldsRelatedFindingsProductArnInput() interface{}
```

- *Type:* interface{}

---

##### `FindingProviderFieldsSeverityLabelInput`<sup>Optional</sup> <a name="FindingProviderFieldsSeverityLabelInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput"></a>

```go
func FindingProviderFieldsSeverityLabelInput() interface{}
```

- *Type:* interface{}

---

##### `FindingProviderFieldsSeverityOriginalInput`<sup>Optional</sup> <a name="FindingProviderFieldsSeverityOriginalInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput"></a>

```go
func FindingProviderFieldsSeverityOriginalInput() interface{}
```

- *Type:* interface{}

---

##### `FindingProviderFieldsTypesInput`<sup>Optional</sup> <a name="FindingProviderFieldsTypesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput"></a>

```go
func FindingProviderFieldsTypesInput() interface{}
```

- *Type:* interface{}

---

##### `FirstObservedAtInput`<sup>Optional</sup> <a name="FirstObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput"></a>

```go
func FirstObservedAtInput() interface{}
```

- *Type:* interface{}

---

##### `GeneratorIdInput`<sup>Optional</sup> <a name="GeneratorIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput"></a>

```go
func GeneratorIdInput() interface{}
```

- *Type:* interface{}

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput"></a>

```go
func IdInput() interface{}
```

- *Type:* interface{}

---

##### `KeywordInput`<sup>Optional</sup> <a name="KeywordInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput"></a>

```go
func KeywordInput() interface{}
```

- *Type:* interface{}

---

##### `LastObservedAtInput`<sup>Optional</sup> <a name="LastObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput"></a>

```go
func LastObservedAtInput() interface{}
```

- *Type:* interface{}

---

##### `MalwareNameInput`<sup>Optional</sup> <a name="MalwareNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput"></a>

```go
func MalwareNameInput() interface{}
```

- *Type:* interface{}

---

##### `MalwarePathInput`<sup>Optional</sup> <a name="MalwarePathInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput"></a>

```go
func MalwarePathInput() interface{}
```

- *Type:* interface{}

---

##### `MalwareStateInput`<sup>Optional</sup> <a name="MalwareStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput"></a>

```go
func MalwareStateInput() interface{}
```

- *Type:* interface{}

---

##### `MalwareTypeInput`<sup>Optional</sup> <a name="MalwareTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput"></a>

```go
func MalwareTypeInput() interface{}
```

- *Type:* interface{}

---

##### `NetworkDestinationDomainInput`<sup>Optional</sup> <a name="NetworkDestinationDomainInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput"></a>

```go
func NetworkDestinationDomainInput() interface{}
```

- *Type:* interface{}

---

##### `NetworkDestinationIpV4Input`<sup>Optional</sup> <a name="NetworkDestinationIpV4Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4Input"></a>

```go
func NetworkDestinationIpV4Input() interface{}
```

- *Type:* interface{}

---

##### `NetworkDestinationIpV6Input`<sup>Optional</sup> <a name="NetworkDestinationIpV6Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6Input"></a>

```go
func NetworkDestinationIpV6Input() interface{}
```

- *Type:* interface{}

---

##### `NetworkDestinationPortInput`<sup>Optional</sup> <a name="NetworkDestinationPortInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput"></a>

```go
func NetworkDestinationPortInput() interface{}
```

- *Type:* interface{}

---

##### `NetworkDirectionInput`<sup>Optional</sup> <a name="NetworkDirectionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput"></a>

```go
func NetworkDirectionInput() interface{}
```

- *Type:* interface{}

---

##### `NetworkProtocolInput`<sup>Optional</sup> <a name="NetworkProtocolInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput"></a>

```go
func NetworkProtocolInput() interface{}
```

- *Type:* interface{}

---

##### `NetworkSourceDomainInput`<sup>Optional</sup> <a name="NetworkSourceDomainInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput"></a>

```go
func NetworkSourceDomainInput() interface{}
```

- *Type:* interface{}

---

##### `NetworkSourceIpV4Input`<sup>Optional</sup> <a name="NetworkSourceIpV4Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4Input"></a>

```go
func NetworkSourceIpV4Input() interface{}
```

- *Type:* interface{}

---

##### `NetworkSourceIpV6Input`<sup>Optional</sup> <a name="NetworkSourceIpV6Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6Input"></a>

```go
func NetworkSourceIpV6Input() interface{}
```

- *Type:* interface{}

---

##### `NetworkSourceMacInput`<sup>Optional</sup> <a name="NetworkSourceMacInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput"></a>

```go
func NetworkSourceMacInput() interface{}
```

- *Type:* interface{}

---

##### `NetworkSourcePortInput`<sup>Optional</sup> <a name="NetworkSourcePortInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput"></a>

```go
func NetworkSourcePortInput() interface{}
```

- *Type:* interface{}

---

##### `NoteTextInput`<sup>Optional</sup> <a name="NoteTextInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput"></a>

```go
func NoteTextInput() interface{}
```

- *Type:* interface{}

---

##### `NoteUpdatedAtInput`<sup>Optional</sup> <a name="NoteUpdatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput"></a>

```go
func NoteUpdatedAtInput() interface{}
```

- *Type:* interface{}

---

##### `NoteUpdatedByInput`<sup>Optional</sup> <a name="NoteUpdatedByInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput"></a>

```go
func NoteUpdatedByInput() interface{}
```

- *Type:* interface{}

---

##### `ProcessLaunchedAtInput`<sup>Optional</sup> <a name="ProcessLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput"></a>

```go
func ProcessLaunchedAtInput() interface{}
```

- *Type:* interface{}

---

##### `ProcessNameInput`<sup>Optional</sup> <a name="ProcessNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput"></a>

```go
func ProcessNameInput() interface{}
```

- *Type:* interface{}

---

##### `ProcessParentPidInput`<sup>Optional</sup> <a name="ProcessParentPidInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput"></a>

```go
func ProcessParentPidInput() interface{}
```

- *Type:* interface{}

---

##### `ProcessPathInput`<sup>Optional</sup> <a name="ProcessPathInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput"></a>

```go
func ProcessPathInput() interface{}
```

- *Type:* interface{}

---

##### `ProcessPidInput`<sup>Optional</sup> <a name="ProcessPidInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput"></a>

```go
func ProcessPidInput() interface{}
```

- *Type:* interface{}

---

##### `ProcessTerminatedAtInput`<sup>Optional</sup> <a name="ProcessTerminatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput"></a>

```go
func ProcessTerminatedAtInput() interface{}
```

- *Type:* interface{}

---

##### `ProductArnInput`<sup>Optional</sup> <a name="ProductArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput"></a>

```go
func ProductArnInput() interface{}
```

- *Type:* interface{}

---

##### `ProductFieldsInput`<sup>Optional</sup> <a name="ProductFieldsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput"></a>

```go
func ProductFieldsInput() interface{}
```

- *Type:* interface{}

---

##### `ProductNameInput`<sup>Optional</sup> <a name="ProductNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput"></a>

```go
func ProductNameInput() interface{}
```

- *Type:* interface{}

---

##### `RecommendationTextInput`<sup>Optional</sup> <a name="RecommendationTextInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput"></a>

```go
func RecommendationTextInput() interface{}
```

- *Type:* interface{}

---

##### `RecordStateInput`<sup>Optional</sup> <a name="RecordStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput"></a>

```go
func RecordStateInput() interface{}
```

- *Type:* interface{}

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.regionInput"></a>

```go
func RegionInput() interface{}
```

- *Type:* interface{}

---

##### `RelatedFindingsIdInput`<sup>Optional</sup> <a name="RelatedFindingsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput"></a>

```go
func RelatedFindingsIdInput() interface{}
```

- *Type:* interface{}

---

##### `RelatedFindingsProductArnInput`<sup>Optional</sup> <a name="RelatedFindingsProductArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput"></a>

```go
func RelatedFindingsProductArnInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceApplicationArnInput`<sup>Optional</sup> <a name="ResourceApplicationArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArnInput"></a>

```go
func ResourceApplicationArnInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceApplicationNameInput`<sup>Optional</sup> <a name="ResourceApplicationNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationNameInput"></a>

```go
func ResourceApplicationNameInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceIamInstanceProfileArnInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIamInstanceProfileArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput"></a>

```go
func ResourceAwsEc2InstanceIamInstanceProfileArnInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceImageIdInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceImageIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput"></a>

```go
func ResourceAwsEc2InstanceImageIdInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceIpV4AddressesInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIpV4AddressesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4AddressesInput"></a>

```go
func ResourceAwsEc2InstanceIpV4AddressesInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceIpV6AddressesInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceIpV6AddressesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6AddressesInput"></a>

```go
func ResourceAwsEc2InstanceIpV6AddressesInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceKeyNameInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceKeyNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput"></a>

```go
func ResourceAwsEc2InstanceKeyNameInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceLaunchedAtInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput"></a>

```go
func ResourceAwsEc2InstanceLaunchedAtInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceSubnetIdInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceSubnetIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput"></a>

```go
func ResourceAwsEc2InstanceSubnetIdInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceTypeInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput"></a>

```go
func ResourceAwsEc2InstanceTypeInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsEc2InstanceVpcIdInput`<sup>Optional</sup> <a name="ResourceAwsEc2InstanceVpcIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput"></a>

```go
func ResourceAwsEc2InstanceVpcIdInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsIamAccessKeyCreatedAtInput`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyCreatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput"></a>

```go
func ResourceAwsIamAccessKeyCreatedAtInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsIamAccessKeyPrincipalNameInput`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyPrincipalNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalNameInput"></a>

```go
func ResourceAwsIamAccessKeyPrincipalNameInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsIamAccessKeyStatusInput`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput"></a>

```go
func ResourceAwsIamAccessKeyStatusInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsIamAccessKeyUserNameInput`<sup>Optional</sup> <a name="ResourceAwsIamAccessKeyUserNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput"></a>

```go
func ResourceAwsIamAccessKeyUserNameInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsIamUserUserNameInput`<sup>Optional</sup> <a name="ResourceAwsIamUserUserNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserNameInput"></a>

```go
func ResourceAwsIamUserUserNameInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsS3BucketOwnerIdInput`<sup>Optional</sup> <a name="ResourceAwsS3BucketOwnerIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput"></a>

```go
func ResourceAwsS3BucketOwnerIdInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceAwsS3BucketOwnerNameInput`<sup>Optional</sup> <a name="ResourceAwsS3BucketOwnerNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput"></a>

```go
func ResourceAwsS3BucketOwnerNameInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceContainerImageIdInput`<sup>Optional</sup> <a name="ResourceContainerImageIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput"></a>

```go
func ResourceContainerImageIdInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceContainerImageNameInput`<sup>Optional</sup> <a name="ResourceContainerImageNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput"></a>

```go
func ResourceContainerImageNameInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceContainerLaunchedAtInput`<sup>Optional</sup> <a name="ResourceContainerLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput"></a>

```go
func ResourceContainerLaunchedAtInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceContainerNameInput`<sup>Optional</sup> <a name="ResourceContainerNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput"></a>

```go
func ResourceContainerNameInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceDetailsOtherInput`<sup>Optional</sup> <a name="ResourceDetailsOtherInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput"></a>

```go
func ResourceDetailsOtherInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceIdInput`<sup>Optional</sup> <a name="ResourceIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput"></a>

```go
func ResourceIdInput() interface{}
```

- *Type:* interface{}

---

##### `ResourcePartitionInput`<sup>Optional</sup> <a name="ResourcePartitionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput"></a>

```go
func ResourcePartitionInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceRegionInput`<sup>Optional</sup> <a name="ResourceRegionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput"></a>

```go
func ResourceRegionInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceTagsInput`<sup>Optional</sup> <a name="ResourceTagsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput"></a>

```go
func ResourceTagsInput() interface{}
```

- *Type:* interface{}

---

##### `ResourceTypeInput`<sup>Optional</sup> <a name="ResourceTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput"></a>

```go
func ResourceTypeInput() interface{}
```

- *Type:* interface{}

---

##### `SampleInput`<sup>Optional</sup> <a name="SampleInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sampleInput"></a>

```go
func SampleInput() interface{}
```

- *Type:* interface{}

---

##### `SeverityLabelInput`<sup>Optional</sup> <a name="SeverityLabelInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput"></a>

```go
func SeverityLabelInput() interface{}
```

- *Type:* interface{}

---

##### `SeverityNormalizedInput`<sup>Optional</sup> <a name="SeverityNormalizedInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalizedInput"></a>

```go
func SeverityNormalizedInput() interface{}
```

- *Type:* interface{}

---

##### `SeverityProductInput`<sup>Optional</sup> <a name="SeverityProductInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProductInput"></a>

```go
func SeverityProductInput() interface{}
```

- *Type:* interface{}

---

##### `SourceUrlInput`<sup>Optional</sup> <a name="SourceUrlInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput"></a>

```go
func SourceUrlInput() interface{}
```

- *Type:* interface{}

---

##### `ThreatIntelIndicatorCategoryInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorCategoryInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput"></a>

```go
func ThreatIntelIndicatorCategoryInput() interface{}
```

- *Type:* interface{}

---

##### `ThreatIntelIndicatorLastObservedAtInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorLastObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput"></a>

```go
func ThreatIntelIndicatorLastObservedAtInput() interface{}
```

- *Type:* interface{}

---

##### `ThreatIntelIndicatorSourceInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorSourceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput"></a>

```go
func ThreatIntelIndicatorSourceInput() interface{}
```

- *Type:* interface{}

---

##### `ThreatIntelIndicatorSourceUrlInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorSourceUrlInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput"></a>

```go
func ThreatIntelIndicatorSourceUrlInput() interface{}
```

- *Type:* interface{}

---

##### `ThreatIntelIndicatorTypeInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput"></a>

```go
func ThreatIntelIndicatorTypeInput() interface{}
```

- *Type:* interface{}

---

##### `ThreatIntelIndicatorValueInput`<sup>Optional</sup> <a name="ThreatIntelIndicatorValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput"></a>

```go
func ThreatIntelIndicatorValueInput() interface{}
```

- *Type:* interface{}

---

##### `TitleInput`<sup>Optional</sup> <a name="TitleInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput"></a>

```go
func TitleInput() interface{}
```

- *Type:* interface{}

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput"></a>

```go
func TypeInput() interface{}
```

- *Type:* interface{}

---

##### `UpdatedAtInput`<sup>Optional</sup> <a name="UpdatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput"></a>

```go
func UpdatedAtInput() interface{}
```

- *Type:* interface{}

---

##### `UserDefinedFieldsInput`<sup>Optional</sup> <a name="UserDefinedFieldsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFieldsInput"></a>

```go
func UserDefinedFieldsInput() interface{}
```

- *Type:* interface{}

---

##### `VerificationStateInput`<sup>Optional</sup> <a name="VerificationStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput"></a>

```go
func VerificationStateInput() interface{}
```

- *Type:* interface{}

---

##### `VulnerabilitiesExploitAvailableInput`<sup>Optional</sup> <a name="VulnerabilitiesExploitAvailableInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailableInput"></a>

```go
func VulnerabilitiesExploitAvailableInput() interface{}
```

- *Type:* interface{}

---

##### `VulnerabilitiesFixAvailableInput`<sup>Optional</sup> <a name="VulnerabilitiesFixAvailableInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailableInput"></a>

```go
func VulnerabilitiesFixAvailableInput() interface{}
```

- *Type:* interface{}

---

##### `WorkflowStateInput`<sup>Optional</sup> <a name="WorkflowStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStateInput"></a>

```go
func WorkflowStateInput() interface{}
```

- *Type:* interface{}

---

##### `WorkflowStatusInput`<sup>Optional</sup> <a name="WorkflowStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput"></a>

```go
func WorkflowStatusInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersResourceTagsList <a name="SecurityhubInsightFiltersResourceTagsList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersResourceTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SecurityhubInsightFiltersResourceTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get"></a>

```go
func Get(index *f64) SecurityhubInsightFiltersResourceTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersResourceTagsOutputReference <a name="SecurityhubInsightFiltersResourceTagsOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersResourceTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SecurityhubInsightFiltersResourceTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetComparison">ResetComparison</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetComparison` <a name="ResetComparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetComparison"></a>

```go
func ResetComparison()
```

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetKey"></a>

```go
func ResetKey()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput">ComparisonInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison">Comparison</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ComparisonInput`<sup>Optional</sup> <a name="ComparisonInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput"></a>

```go
func ComparisonInput() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Comparison`<sup>Required</sup> <a name="Comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison"></a>

```go
func Comparison() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersSampleList <a name="SecurityhubInsightFiltersSampleList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersSampleList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) SecurityhubInsightFiltersSampleList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get"></a>

```go
func Get(index *f64) SecurityhubInsightFiltersSampleOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### SecurityhubInsightFiltersSampleOutputReference <a name="SecurityhubInsightFiltersSampleOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/securityhubinsight"

securityhubinsight.NewSecurityhubInsightFiltersSampleOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) SecurityhubInsightFiltersSampleOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.valueInput">ValueInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.value">Value</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.valueInput"></a>

```go
func ValueInput() interface{}
```

- *Type:* interface{}

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.value"></a>

```go
func Value() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



