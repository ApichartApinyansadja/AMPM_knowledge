# AMPM Database — ER Diagram

> **Database:** ampm_daijai | **Tables:** 111 | **Generated:** 2026-03-09

## Table of Contents

- [Campaign](#campaign)
- [User & Group](#user--group)
- [Rich Menu](#rich-menu)
- [Connector](#connector)
- [Chat & Ticket](#chat--ticket)
- [System & Admin](#system--admin)
- [Cross-Group Relationships](#cross-group-relationships)

---

## Campaign

> 25 tables

Campaigns, waves, audience segments, and broadcast management

```mermaid
erDiagram
    AGGREGATION_STAT {
        campaign_id INT PK
        group_id INT PK
        wave_id INT PK
        interval VARCHAR PK
        period_end_date VARCHAR PK
        overview JSON
        messages JSON
        clicks JSON
        test_mode VARCHAR
        period_start_date VARCHAR
    }
    AGGREGATION_TASK {
        campaign_id INT PK
        wave_id INT PK
        group_id INT PK
        interval VARCHAR PK
        period_end_date VARCHAR PK
        name VARCHAR
        period_start_date VARCHAR
        response_status INT
        response_success LONGTEXT
        response_fail LONGTEXT
    }
    AGGREGATION_UNITS {
        name VARCHAR PK
        property JSON
    }
    AUDIENCE_GROUPS {
        id INT PK
        name VARCHAR
        line_audience_meta JSON
        total_user INT
    }
    AUDIENCE_USERS {
        audience_group_id INT PK
        user_id INT PK
    }
    BROADCAST_MESSAGES {
        id INT PK
        message_ids JSON
        meta JSON
        platform TEXT
    }
    CAMPAIGNS {
        id INT PK
        name VARCHAR
        type ENUM
        sub_type ENUM
        priority INT
        objective VARCHAR
        start_date DATETIME
        end_date DATETIME
        is_active INT
        is_schedule INT
    }
    CAMPAIGNS_INBOUND {
        campaign_id INT PK
        group_id INT PK
        priority INT
    }
    CAMPAIGNS_INSIGHT_SUMMARY {
        id INT PK
        interval ENUM
        type VARCHAR
        sub_type VARCHAR
        total_user INT
        total_send INT
        total_success INT
        total_fail INT
        total_reply INT
        total_unique_open INT
    }
    CAMPAIGNS_INSIGHT_UNFOLLOW {
        id INT PK
        campaign_type VARCHAR
        date_range VARCHAR
        sql_text TEXT
        log JSON
        status ENUM
        total INT
    }
    CAMPAIGNS_OUTBOUND {
        wave_id INT PK
        group_id INT PK
        priority INT
    }
    CONNECTOR_EVENT_LOGS {
        id INT PK
        event_name VARCHAR
        event_data JSON
        source VARCHAR
        result JSON
    }
    COUPON_CODES {
        id INT PK
        code VARCHAR
        is_multi_assign INT
        assigned_at DATETIME
    }
    COUPONS {
        id INT PK
        name VARCHAR
        description TEXT
        image VARCHAR
        thumb VARCHAR
        type ENUM
        term_cond TEXT
        limit INT
        designs JSON
        is_multi_assign INT
    }
    DIGITAL_COUPON_PARTICIPANTS {
        id INT PK
        status ENUM
    }
    DIGITAL_COUPON_WINNERS {
        id INT PK
        announced_at DATETIME
        used_at DATETIME
    }
    EVENT_EXTERNAL_MESSAGES {
        id INT PK
        message_ids JSON
        status INT
        data JSON
        platform VARCHAR
    }
    EVENT_MAPPINGS {
        id INT PK
        title VARCHAR
        type VARCHAR
        event_name VARCHAR
        hash VARCHAR
        url TEXT
        mappings JSON
        conditions JSON
        persona VARCHAR
        score INT
    }
    EVENT_REPLY {
        id INT PK
        platform VARCHAR
        platform_uid VARCHAR
        ref VARCHAR
        is_replied INT
        replied_by VARCHAR
        reply_data JSON
        auto_reply_type VARCHAR
    }
    FUNNEL_AUDIENCES {
        id INT PK
        title VARCHAR
        conditios JSON
        datas INT
    }
    FUNNELS {
        id INT PK
        title VARCHAR
        recieves JSON
        events JSON
        start_date DATETIME
        end_date DATETIME
        datas JSON
        query_sql JSON
        last_days INT
        filter_groups JSON
    }
    GROUP_DIGITAL_COUPONS {
        id INT PK
        related_profile_fields JSON
    }
    LINE_CAMPAIGNS_OUTBOUND {
        wave_id INT PK
        group_id INT PK
        send_type VARCHAR
        schedule_send_date DATETIME
        status VARCHAR
        total_users INT
        total_sent INT
        total_error INT
    }
    NARROWCAST_MESSAGES {
        id INT PK
        message_ids JSON
        meta JSON
        platform TEXT
    }
    WAVES {
        id INT PK
        i INT
        name VARCHAR
        objective VARCHAR
        is_schedule INT
        is_process INT
        start_date DATETIME
        end_date DATETIME
        send_date DATETIME
        sent_date DATETIME
    }
```

---

## User & Group

> 24 tables

Users, groups, admins, roles, and user management

```mermaid
erDiagram
    ADMINS {
        id INT PK
        name VARCHAR
        email VARCHAR
        email_hash VARCHAR
        password VARCHAR
        verifyToken VARCHAR
        status INT
        is_oidc INT
        remember_token VARCHAR
        password_expired_at DATE
    }
    ADMINS_BK {
        id INT PK
        name VARCHAR
        email VARCHAR
        email_hash VARCHAR
        password VARCHAR
        verifyToken VARCHAR
        status INT
        is_oidc INT
        remember_token VARCHAR
        password_expired_at DATE
    }
    GROUP_AUTO_REPLY_LOCATIONS {
        id INT PK
        weight_setting JSON
        filter_setting JSON
        template_message JSON
        priority INT
    }
    GROUP_AUTO_REPLY_MESSAGE {
        id INT PK
        auto_reply_type ENUM
        keyword VARCHAR
        required_previous_keyword VARCHAR
        messages JSON
        message_content JSON
        location GEOMETRY
        latitude VARCHAR
        longitude VARCHAR
        max_allow_distance VARCHAR
    }
    GROUP_LOCATION_PRE_CAL_WEIGHT {
        location_id INT PK
        campaign_id INT PK
        group_id INT PK
        weight JSON
        message_content JSON
    }
    GROUPS {
        id INT PK
        name VARCHAR
        type ENUM
        property JSON
        priority INT
        user_count INT
    }
    GROUPS_CONDITION {
        group_id INT PK
        name VARCHAR
        conditions JSON
        conditions_org JSON
    }
    GROUPS_RICH_MENUS {
        campaign_id INT PK
        group_id INT PK
        priority INT
    }
    INTEREST {
        id INT PK
        name VARCHAR
        level INT
    }
    LEADS {
        id INT PK
        lead_as_of_date DATETIME
        lead_score INT
        web_client_ids JSON
        lead_score_tier VARCHAR
        line_lead_score INT
        web_lead_score INT
        lead_score_at_submit_lead INT
        product_ref VARCHAR
        latest_engaged_product_ref VARCHAR
    }
    LEADS_HISTORY {
        id INT PK
        interval ENUM PK
        lead_as_of_date DATETIME PK
        lead_score INT
        web_client_ids JSON
        lead_score_tier VARCHAR
        line_lead_score INT
        web_lead_score INT
        lead_score_at_submit_lead INT
        product_ref VARCHAR
    }
    LINE_USERS {
        line_user_id VARCHAR PK
        pre_AMPM INT
        profile JSON
        line_status ENUM
        line_follow_date DATETIME
        line_refollow_date DATETIME
        line_unfollow_date DATETIME
    }
    LINEUSERS_SYNC_LOGS {
        id INT PK
        sync_date DATETIME
        info JSON
        total_users INT
        status ENUM
    }
    MESSAGE_GROUP {
        wave_id INT PK
        group_id INT PK
        message_id INT PK
        ordinal INT
        properties JSON
    }
    PROFILE_FIELDS {
        id INT PK
        name VARCHAR
        label VARCHAR
        type VARCHAR
        value JSON
        property JSON
        is_active INT
    }
    REPORT_USERS_GROUPS {
        group_id INT PK
        period DATETIME PK
        interval ENUM PK
        data JSON
    }
    ROLE_ADMINS {
        id INT PK
    }
    ROLES {
        id INT PK
        name VARCHAR
        title VARCHAR
        order INT
    }
    STANDARD_GRAPH_BY_GROUP {
        id INT PK
    }
    USER_CHATS {
        user_id INT PK
        status JSON
        chat_tags JSON
        stage JSON
        profile JSON
        latest_message_at DATETIME
        notes JSON
    }
    USERS {
        id INT PK
        profile JSON
        property JSON
    }
    USERS_GROUPS {
        group_id INT PK
        user_id INT PK
        add_by JSON
    }
    USERS_INTEREST {
        user_id INT PK
        interest_id INT PK
        level INT
    }
    USERS_RICHMENUS {
        id INT PK
        remark JSON
    }
```

---

## Rich Menu

> 8 tables

Rich menu templates and items

```mermaid
erDiagram
    MULTI_TAB_RICH_MENUS {
        id INT PK
        title VARCHAR
        rich_menu_ids JSON
    }
    MULTI_TAB_RICH_MENUS_BK {
        id INT PK
        title VARCHAR
        rich_menu_ids JSON
    }
    RICH_MENU_ITEM_SIZES {
        id INT PK
        image VARCHAR
        width INT
        height INT
    }
    RICH_MENU_ITEMS {
        id INT PK
        title VARCHAR
        type ENUM
        image VARCHAR
        state_conditions JSON
        actions JSON
    }
    RICH_MENU_STATE_MAPPING {
        id INT PK
        items JSON
        conditions JSON
        image VARCHAR
        is_normal_richmenu INT
        rich_menu_alias VARCHAR
    }
    RICH_MENU_TEMPLATES {
        id INT PK
        image VARCHAR
        item INT
        json TEXT
        use_default_image INT
    }
    RICH_MENUS {
        id INT PK
        title VARCHAR
        chat_bar_text VARCHAR
        selected INT
        items JSON
        action JSON
        image_filename VARCHAR
        rich_menu_alias VARCHAR
    }
    RICH_MENUS_ITEMS_LINK {
        position INT
    }
```

---

## Connector

> 6 tables

External connectors and content management

```mermaid
erDiagram
    CONNECTOR_CONTENT_CALL_LOGS {
        id INT PK
        parameters JSON
        result JSON
        details JSON
    }
    CONNECTOR_CONTENTS {
        id INT PK
        name VARCHAR
        URLs JSON
        parameters JSON
        parameters_structure JSON
        code LONGTEXT
        output JSON
        output_properties JSON
        status ENUM
    }
    CONNECTOR_CONTENTS_LOGS {
        id INT PK
        action TEXT
        status JSON
        detail JSON
    }
    CONNECTOR_EVENTS {
        id INT PK
        label VARCHAR
        event_name VARCHAR
        event_data JSON
        properties JSON
        is_active INT
    }
    CONNECTORS {
        id INT PK
        name VARCHAR
        field_category VARCHAR
        domain VARCHAR
        auth_type VARCHAR
        auth_info JSON
        token_type VARCHAR
        access_token VARCHAR
        is_active INT
        expired_at TIMESTAMP
    }
    NOT_USED____CONNECTOR_CONTENT {
        id INT PK
        name VARCHAR
        URLs JSON
        parameters JSON
        parameters_structure JSON
        code LONGTEXT
        output JSON
        status ENUM
    }
```

---

## Chat & Ticket

> 12 tables

Chat messages, tickets, and messaging

```mermaid
erDiagram
    AUTO_TICKETS {
        message_id VARCHAR PK
        message JSON
        status INT
    }
    CHAT_MESSAGES {
        id VARCHAR PK
        timestamp TIMESTAMP
        message JSON
        content_type VARCHAR
        type VARCHAR
        platform VARCHAR
        platform_uid VARCHAR
        platform_message JSON
    }
    CHAT_STATUS {
        id INT PK
        title VARCHAR
        keyword VARCHAR
        text VARCHAR
        color VARCHAR
        ordinal INT
    }
    EXTERNAL_MESSAGES {
        id INT PK
        name VARCHAR
        message_key VARCHAR
        is_dynamic INT
        messages JSON
        message_condition JSON
        message_content JSON
        properties JSON
        profile_fields JSON
    }
    MESSAGE_EXTRA_LIMITS {
        id INT PK
        year INT
        month INT
        extra_limit INT
        reason VARCHAR
    }
    MESSAGE_EXTRA_LIMITS_BK {
        id INT PK
        year INT
        month INT
        extra_limit INT
        reason VARCHAR
    }
    MESSAGE_QUOTA_RESERVATION {
        id INT PK
        date DATETIME
        quota INT
        wave_start_date DATETIME
    }
    MESSAGE_QUOTA_RESERVATION_BK {
        id INT PK
        date DATETIME
        quota INT
    }
    MESSAGE_USAGES {
        id INT PK
        date DATE
        broadcast INT
        push INT
        multicast_message INT
        reply INT
        multicast_external_msg INT
    }
    MESSAGES {
        id INT PK
        title VARCHAR
        type VARCHAR
        content JSON
        content_org JSON
        action JSON
        is_dynamic INT
        has_condition INT
        has_connector_content INT
        properties JSON
    }
    SEND_MESSAGES {
        id INT PK
        message_ids JSON
        meta JSON
        platform_uid VARCHAR
        platform TEXT
    }
    TICKETS {
        id INT PK
        description TEXT
        fields JSON
        messages JSON
        updateds JSON
        response_time JSON
        actived_by INT
        completed_by INT
        completed_at DATETIME
    }
```

---

## System & Admin

> 36 tables

System settings, audit logs, and configuration

```mermaid
erDiagram
    ACTION_DATAS {
        id INT PK
        hash VARCHAR
        type VARCHAR
        data JSON
    }
    ALWAYS_ON_AUTOREPLY {
        id INT PK
        messages JSON
        type ENUM
        sub_type ENUM
        is_active INT
        is_schedule_date INT
        start_date DATE
        end_date DATE
        is_schedule_time INT
        start_time TIME
    }
    AUDIT_LOG_LOOKUPS {
        id INT PK
        module VARCHAR
        action JSON
    }
    AUDIT_LOGS {
        id INT PK
        user_ids JSON
        module VARCHAR
        action VARCHAR
        detail JSON
    }
    BASIC_DATAS {
        id INT PK
        name VARCHAR
        value JSON
        is_active INT
    }
    BOTS {
        id INT PK
        name VARCHAR
        classname VARCHAR
        filename VARCHAR
    }
    BP_CONFIG {
        id INT PK
        mode VARCHAR
        total INT
        target INT
        countdown INT
        hashtag VARCHAR
    }
    BP_HASHTAGS {
        id INT PK
        content JSON
        retweet_count INT
    }
    CATEGORY_FIELDS {
        id INT PK
        name VARCHAR
        label VARCHAR
        properties JSON
    }
    CI_SESSIONS {
        id VARCHAR PK
        ip_address VARCHAR
        timestamp INT
        data BLOB
    }
    CONFIGURATION {
        id INT PK
        name VARCHAR
        title VARCHAR
        type ENUM
        value LONGTEXT
    }
    CONSENT_VERSIONS {
        id INT PK
        version INT
        body LONGTEXT
    }
    CONSENTS {
        id INT PK
        name VARCHAR
        is_active INT
        version_updated_by JSON
    }
    CONVERSION {
        id INT PK
        title VARCHAR
        events JSON
        conversion_value JSON
        last_days INT
        filter_groups JSON
    }
    CSP_REPORTS {
        id INT PK
        document_uri VARCHAR
        referrer VARCHAR
        violated_directive VARCHAR
        original_policy TEXT
        blocked_uri VARCHAR
    }
    EVENTS {
        id INT PK
        type VARCHAR
        platform VARCHAR
        platform_uid VARCHAR
        platform_event JSON
        action_data JSON
        ref VARCHAR
        timestamp DATETIME
        user_agent VARCHAR
    }
    EVENTS_TEST {
        id INT PK
        type VARCHAR
        platform VARCHAR
        platform_uid VARCHAR
        platform_event JSON
        action_data JSON
        ref VARCHAR
        timestamp DATETIME
        user_agent VARCHAR
    }
    FAILED_JOBS {
        id INT PK
        connection TEXT
        queue TEXT
        payload TEXT
        exception TEXT
        failed_at TIMESTAMP
    }
    FIELDS {
        id INT PK
        name VARCHAR
        category VARCHAR
        label VARCHAR
        type ENUM
        value JSON
        property JSON
        is_active INT
    }
    FIELDS_CATEGORIES {
        field_id INT PK
        category_id INT PK
    }
    JOBS {
        id INT PK
        queue VARCHAR
        payload TEXT
        attempts INT
        reserved_at INT
        available_at INT
    }
    LINE_OA_AUTOREPLY {
        id INT PK
        keyword VARCHAR
        mark_as_reply INT
    }
    LINKS {
        id INT PK
        hash VARCHAR
        title VARCHAR
        type INT
        url TEXT
        is_dynamic INT
        is_dynamic_sys_field INT
        action_type INT
        property JSON
        medium VARCHAR
    }
    LOCATIONS {
        id INT PK
        shop_ref VARCHAR
        information JSON
        location GEOMETRY
        is_schedule_time TIME
        start_time TIME
        end_time TIME
        service_days JSON
    }
    LOG {
        id INT PK
        meta JSON
        log_type ENUM
        function_name VARCHAR
        log_data LONGTEXT
        value TEXT
    }
    MIGRATIONS {
        id INT PK
        migration VARCHAR
        batch INT
    }
    NOTES {
        id INT PK
        title VARCHAR
        content TEXT
    }
    POSTCODE {
        postcode VARCHAR
        province VARCHAR
        district VARCHAR
        subdistrict VARCHAR
    }
    REGISTER_TEMPLATES {
        id INT PK
        title VARCHAR
        data JSON
    }
    REPORT_TRIGGER {
        id INT PK
        status ENUM
        data JSON
        exception JSON
    }
    SETTINGS {
        id INT PK
        key VARCHAR
        value TEXT
    }
    STANDARD_GRAPH {
        id INT PK
        name VARCHAR
        type VARCHAR
        value JSON
        is_active INT
        is_show_dashboard INT
    }
    STICKERS {
        id INT PK
        platform VARCHAR
        resource_type VARCHAR
        display_file VARCHAR
        display_contenttype VARCHAR
        keyword JSON
        counter INT
    }
    SURVEY_RESULTS {
        platform_uid VARCHAR PK
        survey_id INT PK
        platform VARCHAR PK
        result JSON
        last_result_ref VARCHAR
        result_history JSON
        accept_consent INT
    }
    SURVEYS {
        id INT PK
        key VARCHAR
        name VARCHAR
        body JSON
        is_multiple_submit INT
        is_active INT
        is_schedule INT
        start_date DATETIME
        end_date DATETIME
    }
    TEST {
        campaign_id INT PK
        group_id INT PK
        priority INT
    }
```

---

## Cross-Group Relationships

```mermaid
erDiagram
    CAMPAIGNS ||--o{ WAVES : campaign_id
    CAMPAIGNS ||--o{ AUDIENCE_GROUPS : campaign_id
    CAMPAIGNS ||--o{ FUNNELS : campaign_id
    CAMPAIGNS ||--o{ COUPONS : campaign_id
    
    GROUPS ||--o{ USERS_GROUPS : group_id
    GROUPS ||--o{ CAMPAIGNS : group_id
    GROUPS ||--o{ GROUP_DIGITAL_COUPONS : group_id
    GROUPS ||--o{ RICH_MENUS : group_id
    
    USERS ||--o{ USERS_GROUPS : user_id
    USERS ||--o{ USER_CHATS : user_id
    USERS ||--o{ LEADS : user_id
    
    LEADS ||--o{ LEADS_HISTORY : lead_id
    
    TICKETS ||--o{ CHAT_MESSAGES : ticket_id
    MESSAGES ||--o{ SEND_MESSAGES : message_id
    
    CONNECTORS ||--o{ CONNECTOR_EVENTS : connector_id
    CONNECTORS ||--o{ CONNECTOR_CONTENTS : connector_id
    
    RICH_MENUS ||--o{ RICH_MENU_ITEMS : rich_menu_id
    RICH_MENU_ITEMS ||--o{ RICH_MENU_ITEM_SIZES : rich_menu_item_id
    
    USERS ||--o{ TICKETS : user_id
    TICKETS ||--o{ AUTO_TICKETS : ticket_id
```

---

## Notes

- **PK** = Primary Key
- **FK** = Foreign Key  
- **One-to-Many** relationships are indicated by `||--o{`
- **Many-to-Many** relationships would use `}o--o{` (if applicable)
- For space efficiency, each diagram shows only the most important columns (max 10 per table)
- Timestamp columns (`created_at`, `updated_at`, `deleted_at`) are included implicitly
- Some system tables are intentionally simplified for clarity

