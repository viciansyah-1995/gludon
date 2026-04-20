# EBP (ERP) - Dual Entity Flow

> Render menggunakan: https://mermaid.live/

---

## 1. Manual Stock Adjustment Flow

```mermaid
flowchart TD
    subgraph "MODE: NON PT"
        A1[Owner beli bahan Baku<br/>dari Supplier External] --> A2[Create Purchase Order]
        A2 --> A3[Receive Goods]
        A3 --> A4[Stok Non PT +2000]
    end
    
    A4 --> B{Admin mau<br/>sinkron ke PT?}
    
    B -->|Yes| C1[Switch ke MODE: PT]
    
    C1 --> C2[Create Stock Adjustment]
    C2 --> C3[Input: Item, Qty, Reason]
    C3 --> C4[Optional: Select reason<br/>'Transfer dari Non PT']
    C4 --> C5[Submit Adjustment]
    C5 --> C6[Stok PT +2000]
    C6 --> C7[Done - Stok Sinkron]
    
    B -->|No| C8[Skip - Stok Non PT only]
    
    style A1 fill:#e3f2fd
    style C1 fill:#e8f5e8
    style C6 fill:#fff3e0
```

---

## 2. Inter-Company Transfer Flow (Legal Way)

```mermaid
flowchart TD
    subgraph "MODE: NON PT"
        N1[Pembelian dari Supplier External] --> N2[Receive Goods]
        N2 --> N3[Stok Non PT: +2000]
    end
    
    N3 --> N4[Selling to PT<br/>Create Sales Order]
    N4 --> N5[Delivery to PT]
    N5 --> N6[Stok Non PT: -2000]
    N6 --> N7[Revenue Recognition<br/>Non PT]
    
    N3 --> P1[MODE: PT]
    
    P1[MODE: PT] --> P2[Create Purchase Order<br/>to Non PT (as Vendor)]
    P2 --> P3[Receive Goods from Non PT]
    P3 --> P4[Stok PT: +2000]
    P4 --> P5[Cost Recognition<br/>PT]
    
    P5 --> P6[Balance Check:<br/>Non PT: 0, PT: +2000]
    
    style N1 fill:#e3f2fd
    style N6 fill:#ffcdd2
    style P4 fill:#c8e6c9
    style P6 fill:#fff9c4
```

---

## 3. Dual Mode Concept Overview

```mermaid
flowchart LR
    subgraph ERP[ERP System - Dual Mode]
        direction TB
        
        subgraph NON_PT[MODE: Non PT<br/>Usaha Perorangan]
            NP1[Purchase Order]
            NP2[Receive Goods]
            NP3[Inventory]
            NP4[Sales to PT]
        end
        
        subgraph PT[MODE: PT<br/>Badan Hukum]
            PT1[Purchase Order<br/>from Non PT]
            PT2[Receive Goods]
            PT3[Inventory]
            PT4[Production]
            PT5[Sales to Customer]
        end
        
        NP2 -->|Stok Update| NP3
        NP3 -->|Transfer| NP4
        NP4 -->|Delivery| PT2
        
        PT2 -->|Stok Update| PT3
        PT3 --> PT4
        PT4 --> PT5
    end
    
    style NON_PT fill:#e1f5fe
    style PT fill:#e8f5e8
    style ERP fill:#f5f5f5
```

---

## 4. Stock Sync Options Comparison

```mermaid
flowchart TD
    START[Start] --> OPTION{Choose Method}
    
    OPTION -->|Option 1<br/>Manual| MANUAL
    OPTION -->|Option 2<br/>Auto-Sync| AUTOSYNC
    OPTION -->|Option 3<br/>Inter-Company| INTERCO
    
    subgraph MANUAL[Manual Stock Adjustment]
        M1[Non PT: Pembelian normal]
        M2[PT Mode: Stock Adj]
        M3[Input Qty manually]
        M4[Submit]
        M5[Stok PT +Qty]
    end
    
    M1 --> M2
    M2 --> M3
    M3 --> M4
    M4 --> M5
    
    subgraph AUTOSYNC[Auto-Sync]
        A1[Non PT: PO Receipt]
        A2[Trigger: Auto Journal]
        A3[Auto create entry ke PT]
        A4[Stok PT +Qty]
    end
    
    A1 --> A2
    A2 --> A3
    A3 --> A4
    
    subgraph INTERCO[Inter-Company Transfer]
        I1[Non PT: Purchase]
        I2[Non PT: Sales to PT]
        I3[PT: PO from Non PT]
        I4[PT: Receive Goods]
        I5[Legal & Audit Trail]
    end
    
    I1 --> I2
    I2 --> I3
    I3 --> I4
    I4 --> I5
    
    M5 --> RESULT1[✅ Simple<br/>⚠️ Manual effort]
    A4 --> RESULT2[✅ Auto<br/>⚠️ Complex setup]
    I5 --> RESULT3[✅ Legal<br/>✅ Audit ready]
    
    style MANUAL fill:#fff3e0
    style AUTOSYNC fill:#e0f7fa
    style INTERCO fill:#e8f5e8
```

---

## 5. Complete Flow Summary

```mermaid
flowchart TB
    subgraph PURCHASE[Beli Bahan Baku]
        P1[Supplier external] -->|Jual ke| P2[Non PT]
        P2[Non PT: Receive Goods] --> P3[Stok: WPC 90 = 2000]
    end
    
    subgraph TRANSFER[Transfer ke PT]
        P3 --> T1{Option?}
        
        T1 -->|Manual| TM1[PT: Stock Adj +2000]
        T1 -->|Auto| TA1[Auto journal +2000]
        T1 -->|Interco| TI1[PT: PO from Non PT]
        
        TM1 --> TM2[Stok PT = 2000]
        TA1 --> TA2[Stok PT = 2000]
        TI1 --> TI2[Stok PT = 2000]
    end
    
    TM2 --> RESULT1[Sinkron ✅]
    TA2 --> RESULT1
    TI2 --> RESULT2[Legal ✅<br/>Audit Trail ✅]
    
    style PURCHASE fill:#e3f2fd
    style TRANSFER fill:#fce4ec
    style RESULT1 fill:#c8e6c9
    style RESULT2 fill:#a5d6a7
```

---

## 6. Data Flow Diagram

```mermaid
flowchart LR
    subgraph DB_NON_PT[Database Non PT]
        DB_N1[products]
        DB_N2[stock_transactions]
        DB_N3[inventory_ledger]
    end
    
    subgraph DB_PT[Database PT]
        DB_P1[products]
        DB_P2[stock_transactions]
        DB_P3[inventory_ledger]
    end
    
    DB_N1 -->|PO Receipt| DB_N2
    DB_N2 -->|Update| DB_N3
    
    DB_N3 -.->|Manual/Auto| DB_P3
    DB_P3 -.->|PO from Non PT| DB_P2
    DB_P2 -->|Update| DB_P1
    
    style DB_NON_PT fill:#e1f5fe
    style DB_PT fill:#e8f5e8
```

---

## Summary

| Method | Flow | Risk | Legal |
|--------|------|------|-------|
| Manual Adj | Non PT → PT: Manual input | ⚠️ Human error | ⚠️ No trail |
| Auto-Sync | Non PT → PT: Auto journal | ⚠️ Complex | ⚠️ Traceable |
| Inter-Co | Non PT → PT: PO/SO | ✅ Clean | ✅ Audit ready |

**Recommendation:** Inter-Company Transfer - paling aman dari sudut pandang compliance.

---

## Legend

- **Rectangle** = Process/Action
- **Diamond** = Decision/Condition
- **Arrow (→)** = Flow direction
- **Dotted Arrow (-.->)** = Indirect relationship
- **Fill colors** = Visual grouping