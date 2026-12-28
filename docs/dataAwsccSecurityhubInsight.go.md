# `dataAwsccSecurityhubInsight` Submodule <a name="`dataAwsccSecurityhubInsight` Submodule" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccSecurityhubInsight <a name="DataAwsccSecurityhubInsight" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight | awscc_securityhub_insight}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsight(scope Construct, id *string, config DataAwsccSecurityhubInsightConfig) DataAwsccSecurityhubInsight
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig">DataAwsccSecurityhubInsightConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig">DataAwsccSecurityhubInsightConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccSecurityhubInsight resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.DataAwsccSecurityhubInsight_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.DataAwsccSecurityhubInsight_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.DataAwsccSecurityhubInsight_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.DataAwsccSecurityhubInsight_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataAwsccSecurityhubInsight resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataAwsccSecurityhubInsight to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataAwsccSecurityhubInsight that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccSecurityhubInsight to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.filters">Filters</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference">DataAwsccSecurityhubInsightFiltersOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.groupByAttribute">GroupByAttribute</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.insightArn">InsightArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.id">Id</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Filters`<sup>Required</sup> <a name="Filters" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.filters"></a>

```go
func Filters() DataAwsccSecurityhubInsightFiltersOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference">DataAwsccSecurityhubInsightFiltersOutputReference</a>

---

##### `GroupByAttribute`<sup>Required</sup> <a name="GroupByAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.groupByAttribute"></a>

```go
func GroupByAttribute() *string
```

- *Type:* *string

---

##### `InsightArn`<sup>Required</sup> <a name="InsightArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.insightArn"></a>

```go
func InsightArn() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccSecurityhubInsightConfig <a name="DataAwsccSecurityhubInsightConfig" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Id: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.id">Id</a></code> | <code>*string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight#id | DataAwsccSecurityhubInsight#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccSecurityhubInsightFilters <a name="DataAwsccSecurityhubInsightFilters" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFilters {

}
```


### DataAwsccSecurityhubInsightFiltersAwsAccountId <a name="DataAwsccSecurityhubInsightFiltersAwsAccountId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersAwsAccountId {

}
```


### DataAwsccSecurityhubInsightFiltersAwsAccountName <a name="DataAwsccSecurityhubInsightFiltersAwsAccountName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersAwsAccountName {

}
```


### DataAwsccSecurityhubInsightFiltersCompanyName <a name="DataAwsccSecurityhubInsightFiltersCompanyName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCompanyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCompanyName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersCompanyName {

}
```


### DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId <a name="DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId {

}
```


### DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId <a name="DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId {

}
```


### DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName <a name="DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName {

}
```


### DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue <a name="DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue {

}
```


### DataAwsccSecurityhubInsightFiltersComplianceStatus <a name="DataAwsccSecurityhubInsightFiltersComplianceStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersComplianceStatus {

}
```


### DataAwsccSecurityhubInsightFiltersConfidence <a name="DataAwsccSecurityhubInsightFiltersConfidence" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersConfidence {

}
```


### DataAwsccSecurityhubInsightFiltersCreatedAt <a name="DataAwsccSecurityhubInsightFiltersCreatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersCreatedAt {

}
```


### DataAwsccSecurityhubInsightFiltersCreatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersCreatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersCriticality <a name="DataAwsccSecurityhubInsightFiltersCriticality" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCriticality.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersCriticality {

}
```


### DataAwsccSecurityhubInsightFiltersDescription <a name="DataAwsccSecurityhubInsightFiltersDescription" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersDescription"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersDescription.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersDescription {

}
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence {

}
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality {

}
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId {

}
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn {

}
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel {

}
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal {

}
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes {

}
```


### DataAwsccSecurityhubInsightFiltersFirstObservedAt <a name="DataAwsccSecurityhubInsightFiltersFirstObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFirstObservedAt {

}
```


### DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersGeneratorId <a name="DataAwsccSecurityhubInsightFiltersGeneratorId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersGeneratorId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersGeneratorId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersGeneratorId {

}
```


### DataAwsccSecurityhubInsightFiltersId <a name="DataAwsccSecurityhubInsightFiltersId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersId {

}
```


### DataAwsccSecurityhubInsightFiltersKeyword <a name="DataAwsccSecurityhubInsightFiltersKeyword" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersKeyword {

}
```


### DataAwsccSecurityhubInsightFiltersLastObservedAt <a name="DataAwsccSecurityhubInsightFiltersLastObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersLastObservedAt {

}
```


### DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersMalwareName <a name="DataAwsccSecurityhubInsightFiltersMalwareName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersMalwareName {

}
```


### DataAwsccSecurityhubInsightFiltersMalwarePath <a name="DataAwsccSecurityhubInsightFiltersMalwarePath" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwarePath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwarePath.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersMalwarePath {

}
```


### DataAwsccSecurityhubInsightFiltersMalwareState <a name="DataAwsccSecurityhubInsightFiltersMalwareState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareState.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersMalwareState {

}
```


### DataAwsccSecurityhubInsightFiltersMalwareType <a name="DataAwsccSecurityhubInsightFiltersMalwareType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersMalwareType {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain <a name="DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4 <a name="DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4 {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6 <a name="DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6 {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkDestinationPort <a name="DataAwsccSecurityhubInsightFiltersNetworkDestinationPort" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationPort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationPort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationPort {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkDirection <a name="DataAwsccSecurityhubInsightFiltersNetworkDirection" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDirection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDirection.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkDirection {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkProtocol <a name="DataAwsccSecurityhubInsightFiltersNetworkProtocol" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkProtocol"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkProtocol.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkProtocol {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkSourceDomain <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceDomain" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceDomain.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkSourceDomain {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4 <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4 {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6 <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6 {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkSourceMac <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceMac" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceMac"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceMac.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkSourceMac {

}
```


### DataAwsccSecurityhubInsightFiltersNetworkSourcePort <a name="DataAwsccSecurityhubInsightFiltersNetworkSourcePort" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourcePort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourcePort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNetworkSourcePort {

}
```


### DataAwsccSecurityhubInsightFiltersNoteText <a name="DataAwsccSecurityhubInsightFiltersNoteText" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteText.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNoteText {

}
```


### DataAwsccSecurityhubInsightFiltersNoteUpdatedAt <a name="DataAwsccSecurityhubInsightFiltersNoteUpdatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAt {

}
```


### DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersNoteUpdatedBy <a name="DataAwsccSecurityhubInsightFiltersNoteUpdatedBy" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedBy {

}
```


### DataAwsccSecurityhubInsightFiltersProcessLaunchedAt <a name="DataAwsccSecurityhubInsightFiltersProcessLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAt {

}
```


### DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersProcessName <a name="DataAwsccSecurityhubInsightFiltersProcessName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProcessName {

}
```


### DataAwsccSecurityhubInsightFiltersProcessParentPid <a name="DataAwsccSecurityhubInsightFiltersProcessParentPid" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessParentPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessParentPid.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProcessParentPid {

}
```


### DataAwsccSecurityhubInsightFiltersProcessPath <a name="DataAwsccSecurityhubInsightFiltersProcessPath" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPath.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProcessPath {

}
```


### DataAwsccSecurityhubInsightFiltersProcessPid <a name="DataAwsccSecurityhubInsightFiltersProcessPid" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPid.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProcessPid {

}
```


### DataAwsccSecurityhubInsightFiltersProcessTerminatedAt <a name="DataAwsccSecurityhubInsightFiltersProcessTerminatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAt {

}
```


### DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersProductArn <a name="DataAwsccSecurityhubInsightFiltersProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProductArn {

}
```


### DataAwsccSecurityhubInsightFiltersProductFields <a name="DataAwsccSecurityhubInsightFiltersProductFields" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductFields.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProductFields {

}
```


### DataAwsccSecurityhubInsightFiltersProductName <a name="DataAwsccSecurityhubInsightFiltersProductName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersProductName {

}
```


### DataAwsccSecurityhubInsightFiltersRecommendationText <a name="DataAwsccSecurityhubInsightFiltersRecommendationText" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecommendationText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecommendationText.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersRecommendationText {

}
```


### DataAwsccSecurityhubInsightFiltersRecordState <a name="DataAwsccSecurityhubInsightFiltersRecordState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecordState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecordState.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersRecordState {

}
```


### DataAwsccSecurityhubInsightFiltersRegion <a name="DataAwsccSecurityhubInsightFiltersRegion" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRegion.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersRegion {

}
```


### DataAwsccSecurityhubInsightFiltersRelatedFindingsId <a name="DataAwsccSecurityhubInsightFiltersRelatedFindingsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsId {

}
```


### DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn <a name="DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn {

}
```


### DataAwsccSecurityhubInsightFiltersResourceApplicationArn <a name="DataAwsccSecurityhubInsightFiltersResourceApplicationArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceApplicationArn {

}
```


### DataAwsccSecurityhubInsightFiltersResourceApplicationName <a name="DataAwsccSecurityhubInsightFiltersResourceApplicationName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceApplicationName {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId <a name="DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId {

}
```


### DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName {

}
```


### DataAwsccSecurityhubInsightFiltersResourceContainerImageId <a name="DataAwsccSecurityhubInsightFiltersResourceContainerImageId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageId {

}
```


### DataAwsccSecurityhubInsightFiltersResourceContainerImageName <a name="DataAwsccSecurityhubInsightFiltersResourceContainerImageName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageName {

}
```


### DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt <a name="DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt {

}
```


### DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersResourceContainerName <a name="DataAwsccSecurityhubInsightFiltersResourceContainerName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerName.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceContainerName {

}
```


### DataAwsccSecurityhubInsightFiltersResourceDetailsOther <a name="DataAwsccSecurityhubInsightFiltersResourceDetailsOther" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceDetailsOther"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceDetailsOther.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceDetailsOther {

}
```


### DataAwsccSecurityhubInsightFiltersResourceId <a name="DataAwsccSecurityhubInsightFiltersResourceId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceId.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceId {

}
```


### DataAwsccSecurityhubInsightFiltersResourcePartition <a name="DataAwsccSecurityhubInsightFiltersResourcePartition" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourcePartition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourcePartition.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourcePartition {

}
```


### DataAwsccSecurityhubInsightFiltersResourceRegion <a name="DataAwsccSecurityhubInsightFiltersResourceRegion" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceRegion.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceRegion {

}
```


### DataAwsccSecurityhubInsightFiltersResourceTags <a name="DataAwsccSecurityhubInsightFiltersResourceTags" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceTags {

}
```


### DataAwsccSecurityhubInsightFiltersResourceType <a name="DataAwsccSecurityhubInsightFiltersResourceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersResourceType {

}
```


### DataAwsccSecurityhubInsightFiltersSample <a name="DataAwsccSecurityhubInsightFiltersSample" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersSample {

}
```


### DataAwsccSecurityhubInsightFiltersSeverityLabel <a name="DataAwsccSecurityhubInsightFiltersSeverityLabel" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityLabel.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersSeverityLabel {

}
```


### DataAwsccSecurityhubInsightFiltersSeverityNormalized <a name="DataAwsccSecurityhubInsightFiltersSeverityNormalized" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityNormalized"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityNormalized.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersSeverityNormalized {

}
```


### DataAwsccSecurityhubInsightFiltersSeverityProduct <a name="DataAwsccSecurityhubInsightFiltersSeverityProduct" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityProduct"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityProduct.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersSeverityProduct {

}
```


### DataAwsccSecurityhubInsightFiltersSourceUrl <a name="DataAwsccSecurityhubInsightFiltersSourceUrl" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSourceUrl.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersSourceUrl {

}
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory {

}
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt {

}
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource {

}
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl {

}
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType {

}
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue {

}
```


### DataAwsccSecurityhubInsightFiltersTitle <a name="DataAwsccSecurityhubInsightFiltersTitle" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersTitle"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersTitle.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersTitle {

}
```


### DataAwsccSecurityhubInsightFiltersType <a name="DataAwsccSecurityhubInsightFiltersType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersType.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersType {

}
```


### DataAwsccSecurityhubInsightFiltersUpdatedAt <a name="DataAwsccSecurityhubInsightFiltersUpdatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersUpdatedAt {

}
```


### DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange {

}
```


### DataAwsccSecurityhubInsightFiltersUserDefinedFields <a name="DataAwsccSecurityhubInsightFiltersUserDefinedFields" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUserDefinedFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUserDefinedFields.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersUserDefinedFields {

}
```


### DataAwsccSecurityhubInsightFiltersVerificationState <a name="DataAwsccSecurityhubInsightFiltersVerificationState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVerificationState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVerificationState.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersVerificationState {

}
```


### DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable <a name="DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable {

}
```


### DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable <a name="DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable {

}
```


### DataAwsccSecurityhubInsightFiltersWorkflowState <a name="DataAwsccSecurityhubInsightFiltersWorkflowState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowState.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersWorkflowState {

}
```


### DataAwsccSecurityhubInsightFiltersWorkflowStatus <a name="DataAwsccSecurityhubInsightFiltersWorkflowStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

&dataawsccsecurityhubinsight.DataAwsccSecurityhubInsightFiltersWorkflowStatus {

}
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccSecurityhubInsightFiltersConfidenceList <a name="DataAwsccSecurityhubInsightFiltersConfidenceList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersConfidenceList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccSecurityhubInsightFiltersConfidenceList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.get"></a>

```go
func Get(index *f64) DataAwsccSecurityhubInsightFiltersConfidenceOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccSecurityhubInsightFiltersConfidenceOutputReference <a name="DataAwsccSecurityhubInsightFiltersConfidenceOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersConfidenceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccSecurityhubInsightFiltersConfidenceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.eq">Eq</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.gte">Gte</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.lte">Lte</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence">DataAwsccSecurityhubInsightFiltersConfidence</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Eq`<sup>Required</sup> <a name="Eq" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.eq"></a>

```go
func Eq() *f64
```

- *Type:* *f64

---

##### `Gte`<sup>Required</sup> <a name="Gte" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.gte"></a>

```go
func Gte() *f64
```

- *Type:* *f64

---

##### `Lte`<sup>Required</sup> <a name="Lte" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.lte"></a>

```go
func Lte() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFiltersConfidence
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence">DataAwsccSecurityhubInsightFiltersConfidence</a>

---


### DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference <a name="DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit">Unit</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value">Value</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange">DataAwsccSecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Unit`<sup>Required</sup> <a name="Unit" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit"></a>

```go
func Unit() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value"></a>

```go
func Value() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFiltersCreatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange">DataAwsccSecurityhubInsightFiltersCreatedAtDateRange</a>

---


### DataAwsccSecurityhubInsightFiltersCreatedAtList <a name="DataAwsccSecurityhubInsightFiltersCreatedAtList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersCreatedAtList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccSecurityhubInsightFiltersCreatedAtList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.get"></a>

```go
func Get(index *f64) DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference <a name="DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersCreatedAtOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange">DateRange</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference">DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.end">End</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.start">Start</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt">DataAwsccSecurityhubInsightFiltersCreatedAt</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DateRange`<sup>Required</sup> <a name="DateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange"></a>

```go
func DateRange() DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference">DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a>

---

##### `End`<sup>Required</sup> <a name="End" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.end"></a>

```go
func End() *string
```

- *Type:* *string

---

##### `Start`<sup>Required</sup> <a name="Start" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.start"></a>

```go
func Start() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFiltersCreatedAt
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt">DataAwsccSecurityhubInsightFiltersCreatedAt</a>

---


### DataAwsccSecurityhubInsightFiltersIdList <a name="DataAwsccSecurityhubInsightFiltersIdList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersIdList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccSecurityhubInsightFiltersIdList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.get"></a>

```go
func Get(index *f64) DataAwsccSecurityhubInsightFiltersIdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccSecurityhubInsightFiltersIdOutputReference <a name="DataAwsccSecurityhubInsightFiltersIdOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersIdOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccSecurityhubInsightFiltersIdOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.comparison">Comparison</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId">DataAwsccSecurityhubInsightFiltersId</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Comparison`<sup>Required</sup> <a name="Comparison" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.comparison"></a>

```go
func Comparison() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFiltersId
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId">DataAwsccSecurityhubInsightFiltersId</a>

---


### DataAwsccSecurityhubInsightFiltersKeywordList <a name="DataAwsccSecurityhubInsightFiltersKeywordList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersKeywordList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccSecurityhubInsightFiltersKeywordList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.get"></a>

```go
func Get(index *f64) DataAwsccSecurityhubInsightFiltersKeywordOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccSecurityhubInsightFiltersKeywordOutputReference <a name="DataAwsccSecurityhubInsightFiltersKeywordOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersKeywordOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccSecurityhubInsightFiltersKeywordOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword">DataAwsccSecurityhubInsightFiltersKeyword</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFiltersKeyword
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword">DataAwsccSecurityhubInsightFiltersKeyword</a>

---


### DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.get"></a>

```go
func Get(index *f64) DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr">Cidr</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Cidr`<sup>Required</sup> <a name="Cidr" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr"></a>

```go
func Cidr() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4</a>

---


### DataAwsccSecurityhubInsightFiltersOutputReference <a name="DataAwsccSecurityhubInsightFiltersOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccSecurityhubInsightFiltersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.awsAccountId">AwsAccountId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.awsAccountName">AwsAccountName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.companyName">CompanyName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId">ComplianceAssociatedStandardsId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId">ComplianceSecurityControlId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName">ComplianceSecurityControlParametersName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue">ComplianceSecurityControlParametersValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceStatus">ComplianceStatus</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.confidence">Confidence</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.createdAt">CreatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.criticality">Criticality</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.description">Description</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence">FindingProviderFieldsConfidence</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality">FindingProviderFieldsCriticality</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId">FindingProviderFieldsRelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn">FindingProviderFieldsRelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel">FindingProviderFieldsSeverityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal">FindingProviderFieldsSeverityOriginal</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes">FindingProviderFieldsTypes</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.firstObservedAt">FirstObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.generatorId">GeneratorId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.id">Id</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.keyword">Keyword</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList">DataAwsccSecurityhubInsightFiltersKeywordList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.lastObservedAt">LastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareName">MalwareName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwarePath">MalwarePath</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareState">MalwareState</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareType">MalwareType</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationDomain">NetworkDestinationDomain</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4">NetworkDestinationIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6">NetworkDestinationIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationPort">NetworkDestinationPort</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDirection">NetworkDirection</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkProtocol">NetworkProtocol</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceDomain">NetworkSourceDomain</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceIpV4">NetworkSourceIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceIpV6">NetworkSourceIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceMac">NetworkSourceMac</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourcePort">NetworkSourcePort</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteText">NoteText</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteUpdatedAt">NoteUpdatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteUpdatedBy">NoteUpdatedBy</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processLaunchedAt">ProcessLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processName">ProcessName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processParentPid">ProcessParentPid</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processPath">ProcessPath</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processPid">ProcessPid</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processTerminatedAt">ProcessTerminatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productArn">ProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productFields">ProductFields</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productName">ProductName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.recommendationText">RecommendationText</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.recordState">RecordState</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.region">Region</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.relatedFindingsId">RelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn">RelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceApplicationArn">ResourceApplicationArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceApplicationName">ResourceApplicationName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn">ResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId">ResourceAwsEc2InstanceImageId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses">ResourceAwsEc2InstanceIpV4Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses">ResourceAwsEc2InstanceIpV6Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName">ResourceAwsEc2InstanceKeyName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt">ResourceAwsEc2InstanceLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId">ResourceAwsEc2InstanceSubnetId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType">ResourceAwsEc2InstanceType</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId">ResourceAwsEc2InstanceVpcId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt">ResourceAwsIamAccessKeyCreatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName">ResourceAwsIamAccessKeyPrincipalName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus">ResourceAwsIamAccessKeyStatus</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName">ResourceAwsIamAccessKeyUserName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName">ResourceAwsIamUserUserName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId">ResourceAwsS3BucketOwnerId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName">ResourceAwsS3BucketOwnerName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerImageId">ResourceContainerImageId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerImageName">ResourceContainerImageName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt">ResourceContainerLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerName">ResourceContainerName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceDetailsOther">ResourceDetailsOther</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceId">ResourceId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourcePartition">ResourcePartition</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceRegion">ResourceRegion</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceTags">ResourceTags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceType">ResourceType</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.sample">Sample</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList">DataAwsccSecurityhubInsightFiltersSampleList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityLabel">SeverityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityNormalized">SeverityNormalized</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityProduct">SeverityProduct</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.sourceUrl">SourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory">ThreatIntelIndicatorCategory</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt">ThreatIntelIndicatorLastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource">ThreatIntelIndicatorSource</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl">ThreatIntelIndicatorSourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType">ThreatIntelIndicatorType</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue">ThreatIntelIndicatorValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.title">Title</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.type">Type</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.updatedAt">UpdatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.userDefinedFields">UserDefinedFields</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.verificationState">VerificationState</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable">VulnerabilitiesExploitAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable">VulnerabilitiesFixAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.workflowState">WorkflowState</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.workflowStatus">WorkflowStatus</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters">DataAwsccSecurityhubInsightFilters</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AwsAccountId`<sup>Required</sup> <a name="AwsAccountId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.awsAccountId"></a>

```go
func AwsAccountId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `AwsAccountName`<sup>Required</sup> <a name="AwsAccountName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.awsAccountName"></a>

```go
func AwsAccountName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `CompanyName`<sup>Required</sup> <a name="CompanyName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.companyName"></a>

```go
func CompanyName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ComplianceAssociatedStandardsId`<sup>Required</sup> <a name="ComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId"></a>

```go
func ComplianceAssociatedStandardsId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlId`<sup>Required</sup> <a name="ComplianceSecurityControlId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId"></a>

```go
func ComplianceSecurityControlId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlParametersName`<sup>Required</sup> <a name="ComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName"></a>

```go
func ComplianceSecurityControlParametersName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ComplianceSecurityControlParametersValue`<sup>Required</sup> <a name="ComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue"></a>

```go
func ComplianceSecurityControlParametersValue() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ComplianceStatus`<sup>Required</sup> <a name="ComplianceStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceStatus"></a>

```go
func ComplianceStatus() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `Confidence`<sup>Required</sup> <a name="Confidence" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.confidence"></a>

```go
func Confidence() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.createdAt"></a>

```go
func CreatedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `Criticality`<sup>Required</sup> <a name="Criticality" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.criticality"></a>

```go
func Criticality() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.description"></a>

```go
func Description() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsConfidence`<sup>Required</sup> <a name="FindingProviderFieldsConfidence" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence"></a>

```go
func FindingProviderFieldsConfidence() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `FindingProviderFieldsCriticality`<sup>Required</sup> <a name="FindingProviderFieldsCriticality" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality"></a>

```go
func FindingProviderFieldsCriticality() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `FindingProviderFieldsRelatedFindingsId`<sup>Required</sup> <a name="FindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId"></a>

```go
func FindingProviderFieldsRelatedFindingsId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsRelatedFindingsProductArn`<sup>Required</sup> <a name="FindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```go
func FindingProviderFieldsRelatedFindingsProductArn() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsSeverityLabel`<sup>Required</sup> <a name="FindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel"></a>

```go
func FindingProviderFieldsSeverityLabel() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsSeverityOriginal`<sup>Required</sup> <a name="FindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal"></a>

```go
func FindingProviderFieldsSeverityOriginal() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `FindingProviderFieldsTypes`<sup>Required</sup> <a name="FindingProviderFieldsTypes" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes"></a>

```go
func FindingProviderFieldsTypes() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `FirstObservedAt`<sup>Required</sup> <a name="FirstObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.firstObservedAt"></a>

```go
func FirstObservedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `GeneratorId`<sup>Required</sup> <a name="GeneratorId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.generatorId"></a>

```go
func GeneratorId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.id"></a>

```go
func Id() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `Keyword`<sup>Required</sup> <a name="Keyword" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.keyword"></a>

```go
func Keyword() DataAwsccSecurityhubInsightFiltersKeywordList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList">DataAwsccSecurityhubInsightFiltersKeywordList</a>

---

##### `LastObservedAt`<sup>Required</sup> <a name="LastObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.lastObservedAt"></a>

```go
func LastObservedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `MalwareName`<sup>Required</sup> <a name="MalwareName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareName"></a>

```go
func MalwareName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `MalwarePath`<sup>Required</sup> <a name="MalwarePath" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwarePath"></a>

```go
func MalwarePath() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `MalwareState`<sup>Required</sup> <a name="MalwareState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareState"></a>

```go
func MalwareState() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `MalwareType`<sup>Required</sup> <a name="MalwareType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareType"></a>

```go
func MalwareType() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `NetworkDestinationDomain`<sup>Required</sup> <a name="NetworkDestinationDomain" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationDomain"></a>

```go
func NetworkDestinationDomain() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `NetworkDestinationIpV4`<sup>Required</sup> <a name="NetworkDestinationIpV4" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4"></a>

```go
func NetworkDestinationIpV4() DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkDestinationIpV6`<sup>Required</sup> <a name="NetworkDestinationIpV6" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6"></a>

```go
func NetworkDestinationIpV6() DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkDestinationPort`<sup>Required</sup> <a name="NetworkDestinationPort" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationPort"></a>

```go
func NetworkDestinationPort() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `NetworkDirection`<sup>Required</sup> <a name="NetworkDirection" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDirection"></a>

```go
func NetworkDirection() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `NetworkProtocol`<sup>Required</sup> <a name="NetworkProtocol" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkProtocol"></a>

```go
func NetworkProtocol() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourceDomain`<sup>Required</sup> <a name="NetworkSourceDomain" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceDomain"></a>

```go
func NetworkSourceDomain() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourceIpV4`<sup>Required</sup> <a name="NetworkSourceIpV4" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceIpV4"></a>

```go
func NetworkSourceIpV4() DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkSourceIpV6`<sup>Required</sup> <a name="NetworkSourceIpV6" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceIpV6"></a>

```go
func NetworkSourceIpV6() DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `NetworkSourceMac`<sup>Required</sup> <a name="NetworkSourceMac" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceMac"></a>

```go
func NetworkSourceMac() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `NetworkSourcePort`<sup>Required</sup> <a name="NetworkSourcePort" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourcePort"></a>

```go
func NetworkSourcePort() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `NoteText`<sup>Required</sup> <a name="NoteText" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteText"></a>

```go
func NoteText() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `NoteUpdatedAt`<sup>Required</sup> <a name="NoteUpdatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteUpdatedAt"></a>

```go
func NoteUpdatedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `NoteUpdatedBy`<sup>Required</sup> <a name="NoteUpdatedBy" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteUpdatedBy"></a>

```go
func NoteUpdatedBy() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ProcessLaunchedAt`<sup>Required</sup> <a name="ProcessLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processLaunchedAt"></a>

```go
func ProcessLaunchedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `ProcessName`<sup>Required</sup> <a name="ProcessName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processName"></a>

```go
func ProcessName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ProcessParentPid`<sup>Required</sup> <a name="ProcessParentPid" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processParentPid"></a>

```go
func ProcessParentPid() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `ProcessPath`<sup>Required</sup> <a name="ProcessPath" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processPath"></a>

```go
func ProcessPath() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ProcessPid`<sup>Required</sup> <a name="ProcessPid" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processPid"></a>

```go
func ProcessPid() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `ProcessTerminatedAt`<sup>Required</sup> <a name="ProcessTerminatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processTerminatedAt"></a>

```go
func ProcessTerminatedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `ProductArn`<sup>Required</sup> <a name="ProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productArn"></a>

```go
func ProductArn() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ProductFields`<sup>Required</sup> <a name="ProductFields" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productFields"></a>

```go
func ProductFields() DataAwsccSecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a>

---

##### `ProductName`<sup>Required</sup> <a name="ProductName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productName"></a>

```go
func ProductName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `RecommendationText`<sup>Required</sup> <a name="RecommendationText" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.recommendationText"></a>

```go
func RecommendationText() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `RecordState`<sup>Required</sup> <a name="RecordState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.recordState"></a>

```go
func RecordState() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.region"></a>

```go
func Region() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `RelatedFindingsId`<sup>Required</sup> <a name="RelatedFindingsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.relatedFindingsId"></a>

```go
func RelatedFindingsId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `RelatedFindingsProductArn`<sup>Required</sup> <a name="RelatedFindingsProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn"></a>

```go
func RelatedFindingsProductArn() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceApplicationArn`<sup>Required</sup> <a name="ResourceApplicationArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceApplicationArn"></a>

```go
func ResourceApplicationArn() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceApplicationName`<sup>Required</sup> <a name="ResourceApplicationName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceApplicationName"></a>

```go
func ResourceApplicationName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceIamInstanceProfileArn`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```go
func ResourceAwsEc2InstanceIamInstanceProfileArn() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceImageId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId"></a>

```go
func ResourceAwsEc2InstanceImageId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceIpV4Addresses`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses"></a>

```go
func ResourceAwsEc2InstanceIpV4Addresses() DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `ResourceAwsEc2InstanceIpV6Addresses`<sup>Required</sup> <a name="ResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses"></a>

```go
func ResourceAwsEc2InstanceIpV6Addresses() DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `ResourceAwsEc2InstanceKeyName`<sup>Required</sup> <a name="ResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName"></a>

```go
func ResourceAwsEc2InstanceKeyName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceLaunchedAt`<sup>Required</sup> <a name="ResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt"></a>

```go
func ResourceAwsEc2InstanceLaunchedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceAwsEc2InstanceSubnetId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId"></a>

```go
func ResourceAwsEc2InstanceSubnetId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceType`<sup>Required</sup> <a name="ResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType"></a>

```go
func ResourceAwsEc2InstanceType() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsEc2InstanceVpcId`<sup>Required</sup> <a name="ResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId"></a>

```go
func ResourceAwsEc2InstanceVpcId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyCreatedAt`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt"></a>

```go
func ResourceAwsIamAccessKeyCreatedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceAwsIamAccessKeyPrincipalName`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName"></a>

```go
func ResourceAwsIamAccessKeyPrincipalName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyStatus`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus"></a>

```go
func ResourceAwsIamAccessKeyStatus() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamAccessKeyUserName`<sup>Required</sup> <a name="ResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName"></a>

```go
func ResourceAwsIamAccessKeyUserName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsIamUserUserName`<sup>Required</sup> <a name="ResourceAwsIamUserUserName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName"></a>

```go
func ResourceAwsIamUserUserName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsS3BucketOwnerId`<sup>Required</sup> <a name="ResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId"></a>

```go
func ResourceAwsS3BucketOwnerId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceAwsS3BucketOwnerName`<sup>Required</sup> <a name="ResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName"></a>

```go
func ResourceAwsS3BucketOwnerName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerImageId`<sup>Required</sup> <a name="ResourceContainerImageId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerImageId"></a>

```go
func ResourceContainerImageId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerImageName`<sup>Required</sup> <a name="ResourceContainerImageName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerImageName"></a>

```go
func ResourceContainerImageName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceContainerLaunchedAt`<sup>Required</sup> <a name="ResourceContainerLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt"></a>

```go
func ResourceContainerLaunchedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `ResourceContainerName`<sup>Required</sup> <a name="ResourceContainerName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerName"></a>

```go
func ResourceContainerName() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceDetailsOther`<sup>Required</sup> <a name="ResourceDetailsOther" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceDetailsOther"></a>

```go
func ResourceDetailsOther() DataAwsccSecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a>

---

##### `ResourceId`<sup>Required</sup> <a name="ResourceId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceId"></a>

```go
func ResourceId() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourcePartition`<sup>Required</sup> <a name="ResourcePartition" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourcePartition"></a>

```go
func ResourcePartition() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceRegion`<sup>Required</sup> <a name="ResourceRegion" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceRegion"></a>

```go
func ResourceRegion() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ResourceTags`<sup>Required</sup> <a name="ResourceTags" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceTags"></a>

```go
func ResourceTags() DataAwsccSecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a>

---

##### `ResourceType`<sup>Required</sup> <a name="ResourceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceType"></a>

```go
func ResourceType() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `Sample`<sup>Required</sup> <a name="Sample" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.sample"></a>

```go
func Sample() DataAwsccSecurityhubInsightFiltersSampleList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList">DataAwsccSecurityhubInsightFiltersSampleList</a>

---

##### `SeverityLabel`<sup>Required</sup> <a name="SeverityLabel" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityLabel"></a>

```go
func SeverityLabel() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `SeverityNormalized`<sup>Required</sup> <a name="SeverityNormalized" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityNormalized"></a>

```go
func SeverityNormalized() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `SeverityProduct`<sup>Required</sup> <a name="SeverityProduct" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityProduct"></a>

```go
func SeverityProduct() DataAwsccSecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `SourceUrl`<sup>Required</sup> <a name="SourceUrl" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.sourceUrl"></a>

```go
func SourceUrl() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorCategory`<sup>Required</sup> <a name="ThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory"></a>

```go
func ThreatIntelIndicatorCategory() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorLastObservedAt`<sup>Required</sup> <a name="ThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt"></a>

```go
func ThreatIntelIndicatorLastObservedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `ThreatIntelIndicatorSource`<sup>Required</sup> <a name="ThreatIntelIndicatorSource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource"></a>

```go
func ThreatIntelIndicatorSource() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorSourceUrl`<sup>Required</sup> <a name="ThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl"></a>

```go
func ThreatIntelIndicatorSourceUrl() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorType`<sup>Required</sup> <a name="ThreatIntelIndicatorType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType"></a>

```go
func ThreatIntelIndicatorType() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `ThreatIntelIndicatorValue`<sup>Required</sup> <a name="ThreatIntelIndicatorValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue"></a>

```go
func ThreatIntelIndicatorValue() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `Title`<sup>Required</sup> <a name="Title" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.title"></a>

```go
func Title() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.type"></a>

```go
func Type() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() DataAwsccSecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `UserDefinedFields`<sup>Required</sup> <a name="UserDefinedFields" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.userDefinedFields"></a>

```go
func UserDefinedFields() DataAwsccSecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a>

---

##### `VerificationState`<sup>Required</sup> <a name="VerificationState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.verificationState"></a>

```go
func VerificationState() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `VulnerabilitiesExploitAvailable`<sup>Required</sup> <a name="VulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable"></a>

```go
func VulnerabilitiesExploitAvailable() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `VulnerabilitiesFixAvailable`<sup>Required</sup> <a name="VulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable"></a>

```go
func VulnerabilitiesFixAvailable() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `WorkflowState`<sup>Required</sup> <a name="WorkflowState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.workflowState"></a>

```go
func WorkflowState() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `WorkflowStatus`<sup>Required</sup> <a name="WorkflowStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.workflowStatus"></a>

```go
func WorkflowStatus() DataAwsccSecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFilters
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters">DataAwsccSecurityhubInsightFilters</a>

---


### DataAwsccSecurityhubInsightFiltersResourceTagsList <a name="DataAwsccSecurityhubInsightFiltersResourceTagsList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersResourceTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccSecurityhubInsightFiltersResourceTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.get"></a>

```go
func Get(index *f64) DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference <a name="DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersResourceTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.comparison">Comparison</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags">DataAwsccSecurityhubInsightFiltersResourceTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Comparison`<sup>Required</sup> <a name="Comparison" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.comparison"></a>

```go
func Comparison() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFiltersResourceTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags">DataAwsccSecurityhubInsightFiltersResourceTags</a>

---


### DataAwsccSecurityhubInsightFiltersSampleList <a name="DataAwsccSecurityhubInsightFiltersSampleList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersSampleList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccSecurityhubInsightFiltersSampleList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.get"></a>

```go
func Get(index *f64) DataAwsccSecurityhubInsightFiltersSampleOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccSecurityhubInsightFiltersSampleOutputReference <a name="DataAwsccSecurityhubInsightFiltersSampleOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/securityhub/v3/dataawsccsecurityhubinsight"

dataawsccsecurityhubinsight.NewDataAwsccSecurityhubInsightFiltersSampleOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccSecurityhubInsightFiltersSampleOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.value">Value</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample">DataAwsccSecurityhubInsightFiltersSample</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.value"></a>

```go
func Value() IResolvable
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccSecurityhubInsightFiltersSample
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample">DataAwsccSecurityhubInsightFiltersSample</a>

---



