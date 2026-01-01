-- Clear existing data
truncate table public.progress cascade;
truncate table public.lectures cascade;

-- 1. Happiness Path (Intro) - Reference: True Parents Theory (참부모론)
-- Note: Please update these titles with the specific "True Parents Theory" lecture titles you have.
insert into public.lectures (category, title, description, video_url, order_index)
values
  ('intro', '제1강: 평화의 꿈과 하나님의 이상', '하나님께서 태초에 꿈꾸셨던 인류 한 가족의 이상세계에 대해 알아봅니다.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 1),
  ('intro', '제2강: 잃어버린 행복과 갈등의 원인', '인류 역사상 끊이지 않는 분쟁과 고통의 근본 원인은 무엇일까요?', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 2),
  ('intro', '제3강: 참부모와 새로운 희망', '인류를 구원하고 평화 세계를 열어갈 참부모님의 생애와 사상.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 3),
  ('intro', '제4강: 축복결혼과 참가정', '참된 사랑의 완성과 영원한 행복의 보금자리인 가정의 가치.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 4),
  ('intro', '제5강: 미래를 여는 우리의 책임', '평화로운 미래를 위해 우리가 실천해야 할 삶의 자세.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 5);

-- 2. Wonli Academy (Advanced) - Reference: Exposition of Divine Principle (원리강론)
insert into public.lectures (category, title, description, video_url, order_index)
values
  ('academy', '총서', '원리강론 전체의 개요와 진리 탐구의 필요성.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 1),
  ('academy', '제1장 창조원리', '하나님의 이성성상, 창조목적, 사위기대, 그리고 인간의 책임분담.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 2),
  ('academy', '제2장 타락론', '죄의 뿌리, 타락의 동기와 경로, 그리고 타락성의 본질.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 3),
  ('academy', '제3장 인류역사의 종말론', '말세의 징조와 새 시대의 도래, 그리고 우리의 자세.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 4),
  ('academy', '제4장 메시아의 강림과 그 재림의 목적', '예수님의 십자가와 재림주님에 대한 예언.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 5),
  ('academy', '제5장 부활론', '죽음과 부활의 의미, 그리고 영인체와 육신의 관계.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 6),
  ('academy', '제6장 예정론', '하나님의 예정과 인간의 책임에 대한 바른 이해.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 7),
  ('academy', '제7장 기독론', '예수님과 성신, 그리고 타락 인간의 중생.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 8),
  ('academy', '제8장 복귀섭리 서론', '타락 인간을 본연의 상태로 복귀해 나가는 탕감복귀 섭리.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 9),
  ('academy', '재림론', '재림주님은 언제, 어디로, 어떻게 오시는가?', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 10);