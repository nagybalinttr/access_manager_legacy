-- phpMyAdmin SQL Dump
-- version 4.4.15.7
-- http://www.phpmyadmin.net
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2018. Ápr 04. 19:12
-- Kiszolgáló verziója: 5.6.31
-- PHP verzió: 5.6.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `categories`
--

CREATE TABLE IF NOT EXISTS `categories` (
  `id` int(11) NOT NULL,
  `uid` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `slug` varchar(255) NOT NULL
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `categories`
--

INSERT INTO `categories` (`id`, `uid`, `name`, `slug`) VALUES
(1, 1, 'Iskolai Hálózat', 'iskolai-halozat'),
(2, 1, 'Email címek', 'email-cimek'),
(3, 1, 'FTP', 'ftp');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `passwords`
--

CREATE TABLE IF NOT EXISTS `passwords` (
  `id` int(11) NOT NULL,
  `cid` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `fields` text NOT NULL,
  `value` text NOT NULL,
  `comment` text NOT NULL
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `passwords`
--

INSERT INTO `passwords` (`id`, `cid`, `title`, `fields`, `value`, `comment`) VALUES
(2, 1, 'H&aacute;l&oacute;zati meghajt&oacute;', 'N8gkj69PiFFjNARqjMmXBWDBwmrdTp7Mk592lPtW+AAu/1uXWWdJW5LfqjpbyHMgYi4wlthixMdUbFlshR8jDorthLG8NxbesFTSSH/PyLg=', 'KE10I0DqYqXIuMd6maRno2gepc0U1gl0zBPxNXY85GU+ZI4FGflSAP0i3FhPvGOKgSf07T1Awi6f3du/9tBcJK2w4cMmsc/TX+QZHeLwX0umHna3a9jtwkUGczeJlwF55P/DFC2qNEKnet19CM6Jw5DbUdX+1MexuFQhXpjCFvA=', ''),
(3, 2, 'Iskolai emailc&iacute;m', 'dssVxWtisJR3xL/qj7/F9YU+Pan/H+6/4dn89pYro4kIvWKPSDln0vDCH/13lHzrt6jrhA4jldxWNhLn0/gmSt5pYygqSmHlKItJ2MEto9xnLIc11itzk8PddvJkKa6WNnDTWrgCeUPoHwhXLq2yiCsKgj4hYhLp5o8vpm/7+Fs=', 'Di6zFwbRTmXU+FliRNU4lcOQH7QRtDZ13uX+sgziTQmPeYrK+ldBgvt6HVdPWTXFXLEWjrWFWTn0ORuJTCsx0HP7M6puUxTRcRjw31i5Av7DQlf29BxBXeWqcoKowwTowJ4ISfcXvJNlOVlkAfGhMKnmHUshlkrzK/GT74V3weINTszGSiF9ypiVWDUCDNZk0T9jLkGDa7P79r5ZkjxKJ3j4+WxDRhN45oxCosx0pwOIv9Df1UUe1oXhVX4rybRE', ''),
(4, 2, 'Priv&aacute;t email', '0waVrTHNZqv6Wg55UY8kusJX8hsEPWPzs6aAnJ5FHZR2nJK3WgjpfuBrkXvNKqcD7fRPAUfDOj05MFYu9/Ug5tZtfX4hQcmPtULJbll4D/Y=', 'u3fiAPg48G6O18DajaKl7Tx6HjeXAV7/KRtd3MeLhyETDsahuzG8EmYqfCUiLxyDlWbxMhjEgptWYooZxmCSReo9a+3w6bQev/precXlNBVsUh5bb6+9qVcy2/vkCz0aoKx71TlKtaRjU4Wp3TW9R69iJVvpDXmLgU3VdgGs2+DCgMbbMNJTA8RNglArZZk8', ''),
(5, 3, 'Teszt szerver', 'SFmrj4W4nZY+d4rNp5PNHZG/iNktG+D0+Nf94mj+Gsh5o67z41FrFH2/uDB25IdfNNVWDGGWPdF+JbUxEa6fWQ==', 'dIdCV/AtJG0i+8CUwEmskeBFdTShLPCam/x6fH1SWsdIsojL8tliqCeWHQOA3nzLpN6DrXesqYOJaimguP06GyBD8eyO8xHqSrtMo/iyJLzZ5FY/ndlx0DGyDOCIsoGrwuxFIzsFVL9IwJaA2aB4DEc4QBZryijtfOZsTxFkehavQCxAtVjJCBuYMkf9orbEOEnfmQX9iGDAgTLoloAuemhxITDIWxO9L5t6YnAaG6Y=', ''),
(6, 3, '&Eacute;les szerver', '3i4tgUu/5YHf57PXRDL6nmnP6ojqaMLbXDeCJbz0GTxTHrwaS2AFT5MFjktF4i9i', 'Th3arg2cWs/7U6efneWiLFt3J/l3oiPdH+w8KIZB88bxX3UlXgwDMmlCGAqmPRRyApzaasS2mbIBwOL1TtyhaMzipWsLEWi1rjtNT58CvbbOwyE4W0tOncbyHFBNiOvPlzSh1bIQXzHzTwtKAAPBTMP5vt9buH1Gkzhbks0HjnaNO0ixFlD/JSi/N/+MdQ3Y', '');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `users`
--

CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL,
  `username` varchar(12) NOT NULL,
  `password` varchar(255) NOT NULL,
  `firstname` varchar(100) NOT NULL,
  `lastname` varchar(100) NOT NULL,
  `email` varchar(200) NOT NULL,
  `rank` int(2) NOT NULL,
  `reg_date` datetime NOT NULL
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `firstname`, `lastname`, `email`, `rank`, `reg_date`) VALUES
(1, 'sirius', '21976d6051c669379c5ee94f411a4fc4d4c94b829684bc8a67f009e8d9c8ecf0ee12ec51253c67c0ab12d1c3324c5d6a8004bc8dc0bc33e40669aa83ea20abad', '', '', '', 1, '2018-04-04 13:30:54');

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `passwords`
--
ALTER TABLE `passwords`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=4;
--
-- AUTO_INCREMENT a táblához `passwords`
--
ALTER TABLE `passwords`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=7;
--
-- AUTO_INCREMENT a táblához `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=2;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
