---
title: lodestar
language_tabs:
  - shell: Shell
  - http: HTTP
  - javascript: JavaScript
  - ruby: Ruby
  - python: Python
  - php: PHP
  - java: Java
  - go: Go
toc_footers: []
includes: []
search: true
code_clipboard: true
highlight_theme: darkula
headingLevel: 2
generator: "@tarslib/widdershins v4.0.30"

---

# lodestar

Base URLs:

# Authentication

- HTTP Authentication, scheme: bearer

# 认证

## POST 登录认证

POST /api/v1/auth/login

> Body 请求参数

```json
{
  "username": "admin",
  "password": "",
  "timestamp": 1755153285936
}
```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object| 否 |none|
|» username|body|string| 是 |登录用户名|
|» password|body|string| 是 |密码（需要先将原始密码+timestamp进行MD5加密）|
|» timestamp|body|integer| 是 |毫秒级别时间戳|

> 返回示例

> 200 Response

```json
{
  "data": "eyJhbGciOiJIUzI1NiJ9.eyJleHAiOjE3NTM2MTAxNjYsImlhdCI6MTc1MDE1NDE2NiwiaXNzIjoibG9kZXN0YXIiLCJzdWIiOiJ1c2VyLWF1dGgiLCJ1c2VyX2lkIjoiMCIsInVzZXJuYW1lIjoiYWRtaW4ifQ.7Z3iPphPpiS95iUtJXe7KFGFZak-XyCJj_-DOAfQkoY",
  "message": null,
  "status": 200
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» data|string|true|none||none|
|» message|null|true|none||none|
|» status|integer|true|none||none|

## GET 认证登出

GET /lodestar/auth/logout

> Body 请求参数

```json
{}
```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object| 否 |none|

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

## GET 认证测试

GET /api/v1/auth/test

> 返回示例

> 200 Response

```json
{
  "status": 0,
  "message": "string",
  "data": true
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|string|true|none||none|
|» data|boolean|true|none||none|

## HEAD 健康检查

HEAD /api/v1/auth/health

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": "OK"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|string|true|none||none|

# 合约

## GET 通道合约查询

GET /api/v1/contracts

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|channel_type|query|string| 是 |查询通道：系统中每个对接的broker都有自己的通道|
|query|query|string| 否 |查询条件：特定的合约名|

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

## GET 订阅合约查询

GET /api/v1/contracts/subscribed

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|gateway_id|query|string| 否 |none|
|query|query|string| 否 |none|
|Authorization|header|string| 否 |none|

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

# 网关

## POST 创建网关

POST /api/v1/gateway

> Body 请求参数

```json
{
  "gateway_id": "SIM_MARKET",
  "description": "sim market gateway",
  "auto_connect": true,
  "channel_type": "SIM",
  "gateway_usage": "MARKET",
  "connection_state": "DISCONNECTED",
  "setting": {},
  "subscribed_contracts": [
    {
      "name": "XAUUSD",
      "unified_symbol": "sim0001@SIM@SPOT",
      "value": "sim0001@SIM@SPOT@SIM",
      "precision": 7,
      "channel_type": "SIM"
    }
  ]
}
```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|Authorization|header|string| 否 |none|
|body|body|object| 否 |none|
|» gateway_id|body|string| 是 |none|
|» description|body|string| 是 |none|
|» auto_connect|body|boolean| 是 |none|
|» channel_type|body|string| 是 |none|
|» gateway_usage|body|string| 是 |none|
|» connection_state|body|string| 是 |none|
|» setting|body|object| 是 |none|
|» subscribed_contracts|body|[object]| 是 |none|
|»» name|body|string| 否 |none|
|»» unified_symbol|body|string| 否 |none|
|»» value|body|string| 否 |none|
|»» precision|body|integer| 否 |none|
|»» channel_type|body|string| 否 |none|

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": true
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|boolean|true|none||none|

## DELETE 删除网关

DELETE /api/v1/gateway

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|gateway_id|query|string| 否 |none|
|Authorization|header|string| 否 |none|

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": true
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|boolean|true|none||none|

## PUT 修改更新

PUT /api/v1/gateway

> Body 请求参数

```json
{
  "gateway_id": "SIM",
  "description": "sim market gateway",
  "auto_connect": true,
  "channel_type": "SIM",
  "gateway_usage": "MARKET",
  "connection_state": "DISCONNECTED",
  "setting": "",
  "subscribed_contracts": [
    {
      "name": "XAUUSD",
      "unified_symbol": "sim0001@CMC@SPOT",
      "value": "sim0001@CMC@SPOT@SIM",
      "precision": 7,
      "channel_type": "SIM"
    }
  ]
}
```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object| 否 |none|

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": true
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|boolean|true|none||none|

## GET 网关列表查询

GET /api/v1/gateway

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|usage|query|string| 否 |none|
|Authorization|header|string| 是 |none|

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": [
    {
      "gatewayId": "ctp001",
      "description": "CTP期货交易网关",
      "channelType": "CTP",
      "gatewayUsage": "TRADE",
      "autoConnect": true,
      "settings": {
        "userId": "user123",
        "password": "******",
        "brokerId": "9999",
        "tdHost": "180.168.146.187:10202",
        "mdHost": "180.168.146.187:10212"
      },
      "subscribedContracts": [
        {
          "name": "rb2405",
          "unifiedSymbol": "rb2405",
          "channelType": "CTP",
          "value": "rb2405@SHFE@FUTURES@CTP",
          "precision": 2
        }
      ],
      "bindedMktGatewayId": "mkt001",
      "connectionState": "CONNECTED"
    },
    {
      "gatewayId": "sim001",
      "description": "模拟交易网关",
      "channelType": "SIM",
      "gatewayUsage": "MARKET_DATA",
      "autoConnect": false,
      "settings": {
        "simulationRate": 1,
        "initBalance": 1000000
      },
      "subscribedContracts": [],
      "bindedMktGatewayId": null,
      "connectionState": "DISCONNECTED"
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|[object]|true|none||none|
|»» gatewayId|string|true|none||none|
|»» description|string|true|none||none|
|»» channelType|string|true|none||none|
|»» gatewayUsage|string|true|none||none|
|»» autoConnect|boolean|true|none||none|
|»» settings|object|true|none||none|
|»»» userId|string|false|none||none|
|»»» password|string|false|none||none|
|»»» brokerId|string|false|none||none|
|»»» tdHost|string|false|none||none|
|»»» mdHost|string|false|none||none|
|»»» simulationRate|integer|true|none||none|
|»»» initBalance|integer|true|none||none|
|»» subscribedContracts|[object]|true|none||none|
|»»» name|string|false|none||none|
|»»» unifiedSymbol|string|false|none||none|
|»»» channelType|string|false|none||none|
|»»» value|string|false|none||none|
|»»» precision|integer|false|none||none|
|»» bindedMktGatewayId|string¦null|true|none||none|
|»» connectionState|string|true|none||none|

## GET 网关连接开启

GET /api/v1/gateway/connection

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|gateway_id|query|string| 否 |none|
|Authorization|header|string| 是 |none|

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": true
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|boolean|true|none||none|

## DELETE 网关连接断开

DELETE /api/v1/gateway/connection

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|gateway_id|query|string| 否 |none|
|Authorization|header|string| 是 |none|

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": true
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|boolean|true|none||none|

## GET 特定网关查询

GET /api/v1/gateway/specific

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|gateway_id|query|string| 否 |none|

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": {
    "gatewayId": "ctp001",
    "description": "CTP期货交易网关",
    "channelType": "CTP",
    "gatewayUsage": "TRADE",
    "autoConnect": true,
    "settings": {
      "userId": "user123",
      "password": "******",
      "brokerId": "9999",
      "tdHost": "180.168.146.187:10202",
      "mdHost": "180.168.146.187:10212",
      "authCode": "0000000000000000",
      "appId": "simnow_client_test"
    },
    "subscribedContracts": [
      {
        "name": "rb2405",
        "unifiedSymbol": "rb2405",
        "channelType": "CTP",
        "value": "rb2405@SHFE@FUTURES@CTP",
        "precision": 2
      },
      {
        "name": "IF2403",
        "unifiedSymbol": "IF2403",
        "channelType": "CTP",
        "value": "IF2403@CFFEX@FUTURES@CTP",
        "precision": 2
      }
    ],
    "bindedMktGatewayId": "mkt001",
    "connectionState": "CONNECTED"
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|object|true|none||none|
|»» gatewayId|string|true|none||none|
|»» description|string|true|none||none|
|»» channelType|string|true|none||none|
|»» gatewayUsage|string|true|none||none|
|»» autoConnect|boolean|true|none||none|
|»» settings|object|true|none||none|
|»»» userId|string|true|none||none|
|»»» password|string|true|none||none|
|»»» brokerId|string|true|none||none|
|»»» tdHost|string|true|none||none|
|»»» mdHost|string|true|none||none|
|»»» authCode|string|true|none||none|
|»»» appId|string|true|none||none|
|»» subscribedContracts|[object]|true|none||none|
|»»» name|string|true|none||none|
|»»» unifiedSymbol|string|true|none||none|
|»»» channelType|string|true|none||none|
|»»» value|string|true|none||none|
|»»» precision|integer|true|none||none|
|»» bindedMktGatewayId|string|true|none||none|
|»» connectionState|string|true|none||none|

## GET 网关活跃状态

GET /api/v1/gateway/active

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|gateway_id|query|string| 否 |none|

> 返回示例

> 200 Response

```json
{
  "status": 200,
  "message": null,
  "data": true
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|中文名|说明|
|---|---|---|---|---|---|
|» status|integer|true|none||none|
|» message|null|true|none||none|
|» data|boolean|true|none||none|

## GET 模拟资金入金

GET /api/v1/gateway/sim_money_io

> Body 请求参数

```json
{
  "gateway_id": "string",
  "money": "string"
}
```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|gateway_id|query|string| 否 |none|
|money|query|string| 否 |none|
|Authorization|header|string| 否 |none|
|body|body|object| 否 |none|
|» gateway_id|body|string| 是 |none|
|» money|body|string| 是 |none|

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

## GET 配置信息查询

GET /api/v1/gateway/settings

> Body 请求参数

```json
{
  "gateway_id": "string",
  "money": "string"
}
```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|channel_type|query|string| 否 |none|
|Authorization|header|string| 否 |none|
|body|body|object| 否 |none|
|» gateway_id|body|string| 是 |none|
|» money|body|string| 是 |none|

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

# 下单

## POST 提交订单

POST /api/v1/trade/submit

> Body 请求参数

```json
{
  "contract_id": "sim0001@CMC@SPOT@SIM",
  "price": "3500.5",
  "stop_price": "3490.0",
  "gateway_id": "SIM_TRADE",
  "volume": 20,
  "price_type": "LAST_PRICE",
  "trade_operation": "BK"
}
```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|Authorization|header|string| 否 |none|
|body|body|object| 否 |none|

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

## POST 取消订单

POST /api/v1/trade/cancel

> Body 请求参数

```json
{
  "origin_order_id": "947f5436-58eb-4c74-ad1b-ecd13e52d8bd",
  "gateway_id": "SIM_TRADE"
}
```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object| 否 |none|

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|none|Inline|

### 返回数据结构

# 数据模型

