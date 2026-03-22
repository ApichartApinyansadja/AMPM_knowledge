-- MySQL dump 10.13  Distrib 8.0.42, for macos15 (arm64)
--
-- Host: sql-wpp-wt-ampm-daijai-ase-d-flexsql02.mysql.database.azure.com    Database: ampm_daijai
-- ------------------------------------------------------
-- Server version	8.0.42-azure

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `leads_history`
--

DROP TABLE IF EXISTS `leads_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leads_history` (
  `id` int NOT NULL,
  `interval` enum('weekly','monthly') CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL DEFAULT 'weekly',
  `lead_as_of_date` datetime(3) NOT NULL DEFAULT '1900-01-01 00:00:00.000',
  `lead_score` mediumint unsigned DEFAULT NULL,
  `line_user_id` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `web_client_ids` json DEFAULT NULL,
  `lead_score_tier` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `line_lead_score` mediumint unsigned DEFAULT NULL,
  `web_lead_score` mediumint unsigned DEFAULT NULL,
  `lead_score_at_submit_lead` mediumint unsigned DEFAULT NULL,
  `product_ref` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'product reference that user explicit specify that they interest e.g. answer in lead form, survery',
  `latest_engaged_product_ref` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'the latest product content that user have been engaged e.g. see product detail, product',
  `latest_engaged_product_value` decimal(11,2) DEFAULT NULL COMMENT 'the value or price of the latest product content that user have been engaged e.g. see product detail, product',
  `latest_engaged_product_total_lead_score` mediumint unsigned DEFAULT NULL COMMENT 'the total lead score of the latest product content that user have been engaged e.g. see product detail, product\nIt mean for lead score period x days, sum all score related to the product of the latest engaged product not just score of the latest one',
  `latest_engaged_product_timestamp` datetime(3) DEFAULT NULL,
  `most_engaged_product_ref` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'the product that user have been engaged with the most e.g. see product detail, product',
  `most_engaged_product_value` decimal(11,2) DEFAULT NULL COMMENT 'the value or price of product that user have been engaged with the most e.g. see product detail, product',
  `most_engaged_product_total_lead_score` mediumint DEFAULT NULL COMMENT 'the total lead score of the product content that user have been engaged the most e.g. see product detail, product\nIt mean for lead score period x days, sum all score related to the product of the latest engaged product not just score of the latest one',
  `most_engaged_product_timestamp` datetime(3) DEFAULT NULL,
  `persona` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'persona of user that provide by user or refer from behavior',
  `external_lead_ref` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'lead ref/id of external system, have this ref mean user already submit lead form',
  `lead_status` enum('open','closed','expired') CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL DEFAULT 'open',
  `lead_stage` enum('active','inactive','submitted','contactable','converted','not_converted','disqualify') CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL DEFAULT 'active',
  `lead_closed_reason` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `lead_closed_at` datetime(3) DEFAULT NULL,
  `lead_submitted_date` datetime(3) DEFAULT NULL,
  `lead_converted_date` datetime(3) DEFAULT NULL COMMENT 'A lead is considered converted when they take a desired action such as making a purchase or becoming a customer. The specific action that defines a lead as converted varies depending on the business and its goals. For example, for an ecommerce business, a lead might be considered converted when they make a purchase on the website. For a B2B business, a lead might be considered converted when they sign up for a product demo or request more information about the company’s services.',
  `event_start_timestamp` datetime(3) DEFAULT NULL COMMENT 'start timestamp of event us to calculate lead_score',
  `event_end_timestamp` datetime(3) DEFAULT NULL COMMENT 'end timestamp of event us to calculate lead_score',
  `property` json DEFAULT NULL,
  `interval_year` varchar(25) COLLATE utf8mb4_bin DEFAULT NULL,
  `interval_unit` varchar(25) COLLATE utf8mb4_bin DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  `deleted_at` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`interval`,`lead_as_of_date`,`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-09 11:26:35
