-- Clean up existing data to avoid duplicates/conflicts during re-seed
truncate table public.lectures cascade;

-- Intro Category: Cham Parents Doctrine (Focus on Happiness/Intro)
-- Assuming a structure based on typical intro lectures
insert into public.lectures (category, title, description, section, video_url, order_index, thumbnail_url, duration)
values
  (
    'intro',
    '제1강: 잃어버린 행복을 찾아서',
    '우리는 왜 행복하지 못한가? 인생의 근본적인 문제와 그 해답을 찾아 떠나는 여정의 시작입니다.',
    'Part 1. 행복의 원리',
    'https://www.youtube.com/watch?v=intro1_mock',
    1,
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop', -- Beach/Happy
    1200
  ),
  (
    'intro',
    '제2강: 나는 누구인가',
    '인간 존재의 목적과 가치, 그리고 영원한 생명에 대해 알아봅니다.',
    'Part 1. 행복의 원리',
    'https://www.youtube.com/watch?v=intro2_mock',
    2,
    'https://images.unsplash.com/photo-1499209974431-2761eb43a768?q=80&w=2070&auto=format&fit=crop', -- Nature/Reflection
    1300
  ),
  (
    'intro',
    '제3강: 참사랑이란 무엇인가',
    '참된 사랑의 속성과 부모의 심정을 통해 본 하나님의 사랑.',
    'Part 2. 사랑의 완성',
    'https://www.youtube.com/watch?v=intro3_mock',
    3,
    'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=2086&auto=format&fit=crop', -- Family/Love
    1400
  ),
  (
    'intro',
    '제4강: 축복과 결혼',
    '남녀의 만남과 결혼이 갖는 우주적 의미와 참된 가정의 가치.',
    'Part 2. 사랑의 완성',
    'https://www.youtube.com/watch?v=intro4_mock',
    4,
    'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop', -- Wedding/Ring
    1500
  ),
  (
    'intro',
    '제5강: 신통일한국과 평화세계',
    '한반도의 통일과 세계 평화를 위한 비전과 우리의 역할.',
    'Part 3. 평화의 꿈',
    'https://www.youtube.com/watch?v=intro5_mock',
    5,
    'https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=2076&auto=format&fit=crop', -- Flag/Peace
    1600
  );

-- Academy Category: Wonli Gangron (Systematic)
-- Part 1: Principle of Creation
insert into public.lectures (category, title, description, section, video_url, order_index, thumbnail_url, duration)
values
  (
    'academy',
    '제1절: 하나님의 이성성상',
    '무형의 하나님이 어떤 분이신지 그 신성을 피조세계를 통해 알아봅니다.',
    '제1장 창조원리',
    'https://www.youtube.com/watch?v=academy1_1_mock',
    1,
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop', -- Space/Cosmos
    1800
  ),
  (
    'academy',
    '제2절: 만유원력과 수수작용',
    '모든 존재가 존재하고 번식하며 활동하는 힘의 근본과 상호관계의 법칙.',
    '제1장 창조원리',
    'https://www.youtube.com/watch?v=academy1_2_mock',
    2,
    'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2022&auto=format&fit=crop', -- Galaxy
    1900
  ),
  (
    'academy',
    '제3절: 창조목적',
    '하나님이 인간과 피조세계를 창조하신 목적은 무엇인가? (3대 축복)',
    '제1장 창조원리',
    'https://www.youtube.com/watch?v=academy1_3_mock',
    3,
    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=2070&auto=format&fit=crop', -- Morning/Sun
    2000
  );

-- Part 1: The Human Fall
insert into public.lectures (category, title, description, section, video_url, order_index, thumbnail_url, duration)
values
  (
    'academy',
    '제1절: 죄의 뿌리',
    '인간의 타락은 선악과를 따먹은 것에서 비롯되었습니다. 선악과의 참된 의미는 무엇일까요?',
    '제2장 타락론',
    'https://www.youtube.com/watch?v=academy2_1_mock',
    4,
    'https://images.unsplash.com/photo-1597953601374-1ffb9165268f?q=80&w=2070&auto=format&fit=crop', -- Apple/Fruit
    1800
  ),
  (
    'academy',
    '제2절: 타락의 동기와 경로',
    '천사장 루시엘과 인간 시조의 타락 과정과 그 배후.',
    '제2장 타락론',
    'https://www.youtube.com/watch?v=academy2_2_mock',
    5,
    'https://images.unsplash.com/photo-1542259649-14a01c40f878?q=80&w=2070&auto=format&fit=crop', -- Dark Forest
    1900
  );

-- Part 1: The Mission of the Messiah
insert into public.lectures (category, title, description, section, video_url, order_index, thumbnail_url, duration)
values
  (
    'academy',
    '제1절: 구원의 섭리',
    '타락한 인간을 본연의 상태로 복귀시키는 구원섭리의 목적.',
    '제4장 메시아론',
    'https://www.youtube.com/watch?v=academy3_1_mock',
    6,
    'https://images.unsplash.com/photo-1437603568260-1f509195b0d1?q=80&w=2070&auto=format&fit=crop', -- Cross/Light
    1800
  );
