-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 10, 2025 at 03:25 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `period_tracker`
--

-- --------------------------------------------------------

--
-- Table structure for table `period_history`
--

CREATE TABLE `period_history` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `period_date` date NOT NULL,
  `cycle_length` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `period_history`
--

INSERT INTO `period_history` (`id`, `user_id`, `period_date`, `cycle_length`) VALUES
(1, 1, '2025-05-01', 28),
(2, 1, '2025-06-01', 30),
(3, 1, '2025-07-01', 27),
(4, 1, '2025-08-01', 29),
(5, 2, '2025-08-01', 5),
(6, 2, '2025-09-03', 5),
(7, 2, '2025-10-01', 4);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `age` int(11) NOT NULL,
  `height` float NOT NULL,
  `weight` float NOT NULL,
  `last_period_date` date NOT NULL,
  `cycle_length` int(11) NOT NULL,
  `period_duration` int(11) NOT NULL,
  `bmi` float DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `age`, `height`, `weight`, `last_period_date`, `cycle_length`, `period_duration`, `bmi`, `created_at`) VALUES
(1, 'nikku', 'nikku@gmail.com', '$2y$10$HSrQ0kUqHcBcxm2EDyKLYe8X2NrVEUpVf5W0QwfRs0TKv2KRlg0Q.', 21, 160, 60, '2025-10-09', 30, 5, 23.4375, '2025-10-09 05:35:13'),
(2, 'na', 'na@gmail.com', '$2y$10$BT6V9abD9lEeQfpiezYry.3eC/14KRJ07dbVvbq457kYGRt70PEcO', 23, 168, 65, '2025-10-01', 29, 5, 23.03, '2025-10-09 14:24:39');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `period_history`
--
ALTER TABLE `period_history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `period_history`
--
ALTER TABLE `period_history`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `period_history`
--
ALTER TABLE `period_history`
  ADD CONSTRAINT `period_history_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
