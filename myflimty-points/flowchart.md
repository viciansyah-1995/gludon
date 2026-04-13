# Point System Flowchart - MyFlimty

> Render menggunakan: https://mermaid.live/ atau VS Code dengan Mermaid extension

---

## 1. Admin Configuration Flow

```mermaid
flowchart TD
    A[Admin Portal] --> B[Master Produk / Variant]
    B --> C[Edit Product/Variant]
    
    C --> D[Input Points Data]
    D --> D1[Product Points: 20]
    D --> D2[Transaction Points: 10]
    
    D --> E{Save Product}
    E -->|Yes| F{Apakah ada perubahan point?}
    E -->|No| C
    
    F -->|Yes| G[Create Log Entry]
    F -->|No| H[Save Product Data]
    
    G --> G1[product_points_log table]
    G1 --> G2[field_changed: 'product_points' or 'transaction_points']
    G1 --> G3[old_value, new_value, changed_by, changed_at, reason]
    G3 --> I[END]
    
    H --> I
```

---

## 2. Checkout & Point Calculation Flow

```mermaid
flowchart TD
    A[Customer Checkout] --> B[Get All Items in Cart]
    B --> C[Loop: For Each Cart Item]
    
    C --> D[Get Product Points from Variant]
    C --> E[Get Transaction Points from Variant]
    
    D --> D1[Calculate: Product Points × qty]
    E --> E1[Calculate: Transaction Points × qty]
    
    D1 --> F[Sum All Items]
    E1 --> F
    
    F --> G[Total Product Points]
    F --> H[Total Transaction Points]
    
    G --> I[Save to order_points Table]
    H --> I
    
    I --> J[Record 1: point_type='product', points=132]
    I --> K[Record 2: point_type='transaction', points=10]
    
    J --> L[Update Customer Point Balance]
    K --> L
    
    L --> M[Generate Receipt]
    M --> N[Receipt: Product Points: 132<br/>Transaction Points: 10<br/>Total: 142]
    N --> O[END]
```

---

## 3. Point History & Logs Flow

```mermaid
flowchart TD
    A[View Point Logs Menu] --> B[Filter Options]
    
    B --> B1[By Product/Variant]
    B --> B2[By Date Range]
    B --> B3[By Admin/User]
    B --> B4[By Point Type]
    
    B1 --> C[Query: product_points_log]
    B2 --> C
    B3 --> C
    B4 --> C
    
    C --> D[Display Log Table]
    
    D --> D1[Date | Field | Change | By]
    D1 --> D2[Apr-13 | Trans | 10→15 | A01]
    D1 --> D3[Mar-26 | Prod | 15→20 | A02]
    D1 --> D4[Jan-05 | Prod | 10→15 | A01]
    
    D --> E[Export to Excel]
    E --> F[END]
```

---

## 4. Complete System Overview

```mermaid
flowchart TB
    subgraph ADMIN[ADMIN SIDE]
        A1[Products List] --> A2[Edit Variant]
        A2 --> A3[Input product_points<br/>transaction_points]
        A3 --> A4{Save}
        A4 -->|Yes| A5{Points Changed?}
        A4 -->|No| A2
        A5 -->|Yes| A6[Create Log Entry]
        A5 -->|No| A7[Save to DB]
        A6 --> A8[product_points_log]
        A8 --> A7
        A7 --> A9[END]
    end
    
    subgraph USER[USER SIDE]
        U1[Browse Products] --> U2[Add to Cart]
        U2 --> U3[Checkout]
        U3 --> U4[Calculate Points]
        U4 --> U5[Product Points × qty]
        U4 --> U6[Transaction Points × qty]
        U5 --> U7[Sum Total]
        U6 --> U7
        U7 --> U8[Save to order_points]
        U8 --> U9[Update Customer Balance]
        U9 --> U10[Show in Receipt]
        U10 --> U11[END]
    end
    
    A7 -.->|Data stored| U4
```

---

## 5. Data Flow Summary

```mermaid
flowchart LR
    subgraph MASTER[Master Product/Variant]
        M1[product_points]
        M2[transaction_points]
    end
    
    subgraph LOG[History Log]
        L1[product_points_log<br/>table]
    end
    
    subgraph CHECKOUT[Checkout Process]
        C1[Loop Items]
        C2[Calculate<br/>Product Points<br/>× qty]
        C3[Calculate<br/>Transaction Points<br/>× qty]
        C4[Sum Total]
    end
    
    subgraph TRANS[Transaction Records]
        T1[order_points<br/>table]
    end
    
    subgraph BALANCE[Customer Balance]
        B1[customer_points<br/>table]
    end
    
    M1 -->|Admin input| M2
    M2 --> L1
    L1 -.->|Auto-create<br/>when changed| CHECKOUT
    
    C1 --> C2
    C1 --> C3
    C2 --> C4
    C3 --> C4
    C4 --> T1
    T1 --> B1
    
    style ADMIN fill:#e1f5fe
    style USER fill:#e8f5e8
    style LOG fill:#fff3e0
    style TRANS fill:#fce4ec
    style BALANCE fill:#f3e5f5
```

---

## 6. Point Calculation Detail

```mermaid
flowchart TD
    Start[Checkout Process] --> GetItems[Get Cart Items]
    
    GetItems --> Loop1[For Each Item]
    
    Loop1 --> GetVariant[Get Variant Data]
    GetVariant --> GetPP[product_points]
    GetVariant --> GetTP[transaction_points]
    
    GetPP --> CalcPP[Product Points =<br/>variant.product_points × qty]
    GetTP --> CalcTP[Transaction Points =<br/>variant.transaction_points × qty]
    
    CalcPP --> AddPP[Add to Total Product Points]
    CalcTP --> AddTP[Add to Total Transaction Points]
    
    AddPP --> MoreItem{More Items?}
    AddTP --> MoreItem
    
    MoreItem -->|Yes| Loop1
    MoreItem -->|No| SaveRecord[Save to order_points]
    
    SaveRecord --> Record1[point_type: 'product'<br/>points: Total Product Points]
    SaveRecord --> Record2[point_type: 'transaction'<br/>points: Total Transaction Points]
    
    Record1 --> UpdateBal[Update Customer Balance]
    Record2 --> UpdateBal
    
    UpdateBal --> ShowReceipt[Show in Receipt]
    ShowReceipt --> End[END]
```

---

## 7. Log Creation Flow (Auto)

```mermaid
flowchart TD
    A[Admin Save Product] --> B{product_points<br/>changed?}
    A --> C{transaction_points<br/>changed?}
    
    B -->|Yes| D1[Create Log:<br/>field='product_points'<br/>old_value=X<br/>new_value=Y<br/>changed_by=admin]
    B -->|No| E[Skip]
    
    C -->|Yes| D2[Create Log:<br/>field='transaction_points'<br/>old_value=A<br/>new_value=B<br/>changed_by=admin]
    C -->|No| E
    
    D1 --> F[Save to DB]
    D2 --> F
    F --> G[product_points_log table]
    G --> H[END]
    
    E --> H
```

---

## Legend

- **Rectangle** = Process/Action
- **Diamond** = Decision/Condition
- **Arrow (→)** = Flow direction
- **Dotted Arrow (-.->)** = Indirect relationship

---

## Cara Menggunakan

1. Copy kode mermaid ke file `.md`
2. Buka https://mermaid.live/
3. Paste kode untuk generate diagram visual
4. Atau gunakan VS Code dengan extension "Mermaid Preview"