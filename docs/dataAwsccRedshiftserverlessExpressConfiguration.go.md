# `dataAwsccRedshiftserverlessExpressConfiguration` Submodule <a name="`dataAwsccRedshiftserverlessExpressConfiguration` Submodule" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccRedshiftserverlessExpressConfiguration <a name="DataAwsccRedshiftserverlessExpressConfiguration" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration | awscc_redshiftserverless_express_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.NewDataAwsccRedshiftserverlessExpressConfiguration(scope Construct, id *string, config DataAwsccRedshiftserverlessExpressConfigurationConfig) DataAwsccRedshiftserverlessExpressConfiguration
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig">DataAwsccRedshiftserverlessExpressConfigurationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig">DataAwsccRedshiftserverlessExpressConfigurationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccRedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfiguration_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfiguration_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfiguration_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfiguration_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataAwsccRedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataAwsccRedshiftserverlessExpressConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataAwsccRedshiftserverlessExpressConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccRedshiftserverlessExpressConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.configParameters">ConfigParameters</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList">DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.dbName">DbName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.endpoint">Endpoint</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference">DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.loggingConfiguration">LoggingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.maxCapacity">MaxCapacity</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.workgroupArn">WorkgroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.workgroupName">WorkgroupName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.id">Id</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `ConfigParameters`<sup>Required</sup> <a name="ConfigParameters" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.configParameters"></a>

```go
func ConfigParameters() DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList">DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList</a>

---

##### `DbName`<sup>Required</sup> <a name="DbName" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.dbName"></a>

```go
func DbName() *string
```

- *Type:* *string

---

##### `Endpoint`<sup>Required</sup> <a name="Endpoint" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.endpoint"></a>

```go
func Endpoint() DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference">DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference</a>

---

##### `LoggingConfiguration`<sup>Required</sup> <a name="LoggingConfiguration" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.loggingConfiguration"></a>

```go
func LoggingConfiguration() DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a>

---

##### `MaxCapacity`<sup>Required</sup> <a name="MaxCapacity" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.maxCapacity"></a>

```go
func MaxCapacity() *f64
```

- *Type:* *f64

---

##### `WorkgroupArn`<sup>Required</sup> <a name="WorkgroupArn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.workgroupArn"></a>

```go
func WorkgroupArn() *string
```

- *Type:* *string

---

##### `WorkgroupName`<sup>Required</sup> <a name="WorkgroupName" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.workgroupName"></a>

```go
func WorkgroupName() *string
```

- *Type:* *string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccRedshiftserverlessExpressConfigurationConfig <a name="DataAwsccRedshiftserverlessExpressConfigurationConfig" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

&dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig {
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.id">Id</a></code> | <code>*string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration#id | DataAwsccRedshiftserverlessExpressConfiguration#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccRedshiftserverlessExpressConfigurationConfigParameters <a name="DataAwsccRedshiftserverlessExpressConfigurationConfigParameters" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

&dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters {

}
```


### DataAwsccRedshiftserverlessExpressConfigurationEndpoint <a name="DataAwsccRedshiftserverlessExpressConfigurationEndpoint" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

&dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint {

}
```


### DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration <a name="DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

&dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration {

}
```


### DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus <a name="DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

&dataawsccredshiftserverlessexpressconfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus {

}
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList <a name="DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.NewDataAwsccRedshiftserverlessExpressConfigurationConfigParametersList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.get"></a>

```go
func Get(index *f64) DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference <a name="DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.NewDataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey">ParameterKey</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue">ParameterValue</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters">DataAwsccRedshiftserverlessExpressConfigurationConfigParameters</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ParameterKey`<sup>Required</sup> <a name="ParameterKey" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey"></a>

```go
func ParameterKey() *string
```

- *Type:* *string

---

##### `ParameterValue`<sup>Required</sup> <a name="ParameterValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue"></a>

```go
func ParameterValue() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccRedshiftserverlessExpressConfigurationConfigParameters
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters">DataAwsccRedshiftserverlessExpressConfigurationConfigParameters</a>

---


### DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference <a name="DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.NewDataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.address">Address</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.port">Port</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint">DataAwsccRedshiftserverlessExpressConfigurationEndpoint</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Address`<sup>Required</sup> <a name="Address" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.address"></a>

```go
func Address() *string
```

- *Type:* *string

---

##### `Port`<sup>Required</sup> <a name="Port" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.port"></a>

```go
func Port() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccRedshiftserverlessExpressConfigurationEndpoint
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint">DataAwsccRedshiftserverlessExpressConfigurationEndpoint</a>

---


### DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference <a name="DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.NewDataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType">LogDestinationType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports">LogExports</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction">S3TableAction</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity">S3TableGranularity</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId">S3TableKmsKeyId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames">S3TableNames</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus">S3TablePublishStatus</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogDestinationType`<sup>Required</sup> <a name="LogDestinationType" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType"></a>

```go
func LogDestinationType() *string
```

- *Type:* *string

---

##### `LogExports`<sup>Required</sup> <a name="LogExports" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports"></a>

```go
func LogExports() *[]*string
```

- *Type:* *[]*string

---

##### `S3TableAction`<sup>Required</sup> <a name="S3TableAction" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction"></a>

```go
func S3TableAction() *string
```

- *Type:* *string

---

##### `S3TableGranularity`<sup>Required</sup> <a name="S3TableGranularity" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity"></a>

```go
func S3TableGranularity() *string
```

- *Type:* *string

---

##### `S3TableKmsKeyId`<sup>Required</sup> <a name="S3TableKmsKeyId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId"></a>

```go
func S3TableKmsKeyId() *string
```

- *Type:* *string

---

##### `S3TableNames`<sup>Required</sup> <a name="S3TableNames" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames"></a>

```go
func S3TableNames() *[]*string
```

- *Type:* *[]*string

---

##### `S3TablePublishStatus`<sup>Required</sup> <a name="S3TablePublishStatus" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus"></a>

```go
func S3TablePublishStatus() DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---


### DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference <a name="DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/redshiftserverless/v3/dataawsccredshiftserverlessexpressconfiguration"

dataawsccredshiftserverlessexpressconfiguration.NewDataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll">EnabledAll</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes">LastIngestionTimes</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace">S3TableNamespace</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables">S3Tables</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `EnabledAll`<sup>Required</sup> <a name="EnabledAll" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll"></a>

```go
func EnabledAll() IResolvable
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

---

##### `LastIngestionTimes`<sup>Required</sup> <a name="LastIngestionTimes" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes"></a>

```go
func LastIngestionTimes() StringMap
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.StringMap

---

##### `S3TableNamespace`<sup>Required</sup> <a name="S3TableNamespace" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace"></a>

```go
func S3TableNamespace() *string
```

- *Type:* *string

---

##### `S3Tables`<sup>Required</sup> <a name="S3Tables" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables"></a>

```go
func S3Tables() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a>

---



