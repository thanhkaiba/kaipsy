import type { Myth } from './types';

export const myths: Myth[] = [
  {
    id: 'muoi-phan-tram-nao',
    claim: 'Con người chỉ dùng 10% bộ não, 90% còn lại đang ngủ yên.',
    truth: false,
    explain:
      'Ảnh chụp não cho thấy trong một ngày, gần như mọi vùng não đều hoạt động, kể cả lúc ta ngủ. Tổn thương ở hầu hết các vùng đều để lại hậu quả, điều sẽ không xảy ra nếu 90% bộ não là thừa. Não chỉ chiếm khoảng 2% cân nặng nhưng tiêu tốn khoảng 20% năng lượng của cơ thể.',
    source: 'Beyerstein, 1999',
  },
  {
    id: 'ngu-cung-co-tri-nho',
    claim: 'Ngủ đủ sau khi học giúp bạn nhớ bài tốt hơn.',
    truth: true,
    explain:
      'Trong lúc ngủ, não "phát lại" những gì vừa học và chuyển dần chúng sang kho lưu trữ lâu dài. Nhiều nghiên cứu cho thấy người được ngủ sau khi học nhớ tốt hơn người phải thức. Thức trắng đêm ôn thi vì thế thường lợi bất cập hại.',
    source: 'Rasch & Born, 2013',
  },
  {
    id: 'phong-cach-hoc',
    claim: 'Mỗi người có một "phong cách học" riêng (nhìn, nghe hoặc vận động) và học tốt nhất khi được dạy đúng phong cách đó.',
    truth: false,
    explain:
      'Người ta đúng là có sở thích học khác nhau, nhưng dạy khớp với sở thích ấy không làm kết quả tốt hơn. Một bản tổng quan năm 2008 gần như không tìm thấy bằng chứng chặt chẽ nào ủng hộ ý tưởng này. Cách trình bày nên chọn theo nội dung: học bản đồ thì cần nhìn, học phát âm thì cần nghe.',
    source: 'Pashler và cộng sự, 2008',
  },
  {
    id: 'xa-gian',
    claim: 'Đang giận thì cứ đấm gối, la hét cho hả, cơn giận sẽ nguôi nhanh hơn.',
    truth: false,
    explain:
      'Trong một thí nghiệm, những người đấm bao cát trong lúc nghĩ về kẻ vừa chọc tức mình lại giận hơn và hung hăng hơn so với nhóm chỉ ngồi yên vài phút. "Xả" kiểu này giữ cho cơ thể ở trạng thái kích động và nuôi cơn giận. Hít thở chậm, đi bộ hay chờ cơn giận lắng xuống có ích hơn.',
    source: 'Bushman, 2002',
  },
  {
    id: 'da-nhiem',
    claim: 'Làm nhiều việc cùng lúc khiến bạn chậm hơn và sai nhiều hơn so với làm từng việc một.',
    truth: true,
    explain:
      'Thứ ta gọi là đa nhiệm thực ra là chuyển qua chuyển lại giữa các việc. Mỗi lần chuyển, não mất một khoảng thời gian để đổi mục tiêu và đổi quy tắc. Việc càng phức tạp thì cái giá này càng lớn.',
    source: 'Rubinstein, Meyer & Evans, 2001',
  },
  {
    id: 'nao-trai-nao-phai',
    claim: 'Người thuận não trái thì giỏi logic, người thuận não phải thì giàu sáng tạo.',
    truth: false,
    explain:
      'Một số chức năng có nghiêng về một bán cầu, ví dụ ngôn ngữ thường thiên về bên trái. Nhưng khi quét não hơn 1.000 người, các nhà khoa học không thấy ai dùng một bán cầu trội hơn hẳn bán cầu kia. Cả logic lẫn sáng tạo đều cần hai nửa não phối hợp.',
    source: 'Nielsen và cộng sự, 2013',
  },
  {
    id: 'ky-uc-may-quay',
    claim: 'Trí nhớ giống máy quay phim: chuyện đã ghi lại thì khi nhớ ra sẽ y như lúc xảy ra.',
    truth: false,
    explain:
      'Mỗi lần nhớ lại, não dựng lại ký ức từ nhiều mảnh ghép và có thể trộn thêm thông tin mới. Trong thí nghiệm kinh điển, chỉ cần đổi một từ trong câu hỏi về vụ va chạm xe là người xem ước lượng tốc độ khác đi, có người còn "nhớ" ra kính vỡ dù trong phim không hề có. Một ký ức sống động và chắc chắn vẫn có thể sai.',
    source: 'Loftus & Palmer, 1974',
  },
  {
    id: 'tu-kiem-tra',
    claim: 'Gấp sách lại và tự kiểm tra giúp nhớ lâu hơn là đọc đi đọc lại.',
    truth: true,
    explain:
      'Trong một thí nghiệm, nhóm đọc lại bài nhớ nhỉnh hơn sau 5 phút, nhưng một tuần sau nhóm tự kiểm tra nhớ được nhiều hơn rõ rệt. Cố lôi kiến thức ra khỏi đầu làm đường dẫn tới nó vững hơn. Đọc lại thì dễ chịu và tạo cảm giác "mình thuộc rồi", nhưng cảm giác ấy hay đánh lừa.',
    source: 'Roediger & Karpicke, 2006',
  },
  {
    id: 'trai-dau-hut-nhau',
    claim: 'Trong tình yêu, trái dấu thì hút nhau.',
    truth: false,
    explain:
      'Tổng hợp hơn 300 nghiên cứu cho thấy người ta thường bị thu hút bởi người giống mình về quan điểm, giá trị và sở thích, chứ không phải người trái ngược. Với những cặp đã gắn bó lâu, điều dự báo sự quý mến là việc hai người cảm thấy mình giống nhau, còn mức giống nhau đo được thì ít quan trọng hơn. Khác biệt có thể gây tò mò lúc đầu, nhưng chưa có bằng chứng rằng nó kéo hai người lại gần nhau.',
    source: 'Montoya, Horton & Kirchner, 2008',
  },
  {
    id: 'hai-muoi-mot-ngay',
    claim: 'Chỉ cần kiên trì đúng 21 ngày là hình thành được một thói quen mới.',
    truth: false,
    explain:
      'Con số 21 bắt nguồn từ quan sát của một bác sĩ phẫu thuật thẩm mỹ thập niên 1960, không phải từ nghiên cứu về thói quen. Khi theo dõi thực tế, trung vị là 66 ngày và dao động từ 18 đến 254 ngày tùy người, tùy việc. Sau ba tuần mà chưa thành nếp là chuyện bình thường.',
    source: 'Lally và cộng sự, 2010',
  },
  {
    id: 'mim-cuoi',
    claim: 'Chủ động mỉm cười có thể khiến bạn thấy vui hơn một chút.',
    truth: true,
    explain:
      'Một nghiên cứu hợp tác trên gần 4.000 người ở 19 nước cho thấy khi làm theo một nét mặt cười, người ta thấy vui hơn so với khi giữ mặt bình thường. Tuy vậy hiệu ứng rất nhỏ. Mỉm cười không thay thế được việc chăm sóc tinh thần, và không ai cần ép mình cười khi đang buồn.',
    source: 'Coles và cộng sự, 2022',
  },
  {
    id: 'mozart',
    claim: 'Cho trẻ nghe nhạc Mozart sẽ giúp trẻ thông minh hơn.',
    truth: false,
    explain:
      'Nghiên cứu gốc năm 1993 làm trên sinh viên đại học, và chỉ thấy điểm một bài kiểm tra không gian nhích lên trong khoảng 10 đến 15 phút. Tổng hợp các nghiên cứu về sau hầu như không thấy hiệu ứng riêng nào của Mozart. Âm nhạc vẫn đáng nghe vì niềm vui nó đem lại.',
    source: 'Pietschnig, Voracek & Formann, 2010',
  },
  {
    id: 'may-phat-hien-noi-doi',
    claim: 'Máy phát hiện nói dối cho biết chính xác ai đang nói dối.',
    truth: false,
    explain:
      'Máy chỉ đo nhịp tim, nhịp thở và mồ hôi, tức là mức căng thẳng của cơ thể chứ không đo được lời nói dối. Người ngay mà lo lắng có thể bị "bắt", còn người nói dối bình tĩnh có thể lọt. Hội đồng Nghiên cứu Quốc gia Hoa Kỳ kết luận độ chính xác của máy không đủ để dùng vào việc sàng lọc nhân sự.',
    source: 'Hội đồng Nghiên cứu Quốc gia Hoa Kỳ, 2003',
  },
  {
    id: 'van-dong-tram-cam',
    claim: 'Vận động thể chất đều đặn giúp giảm các triệu chứng trầm cảm.',
    truth: true,
    explain:
      'Nhiều bản tổng hợp nghiên cứu cho thấy đi bộ, chạy, tập tạ hay yoga đều giúp giảm triệu chứng trầm cảm và lo âu. Vận động là phần bổ trợ chứ không thay cho trị liệu tâm lý hay thuốc khi cần. Nếu bạn đang rất mệt, vài phút đi bộ cũng đã là một khởi đầu tốt.',
    source: 'Singh và cộng sự, 2023',
  },
  {
    id: 'tam-than-phan-liet',
    claim: 'Tâm thần phân liệt nghĩa là một người có nhiều nhân cách.',
    truth: false,
    explain:
      'Đây là hai tình trạng khác nhau. Người sống với tâm thần phân liệt có thể gặp ảo giác, hoang tưởng hoặc suy nghĩ rối loạn, chứ không "chia" thành nhiều con người. Chữ "phân liệt" chỉ sự rời rạc giữa suy nghĩ, cảm xúc và nhận thức. Với điều trị và sự nâng đỡ của người thân, nhiều người sống ổn định.',
    source: 'DSM-5-TR, Hiệp hội Tâm thần học Hoa Kỳ, 2022',
  },
  {
    id: 'hoi-ve-tu-tu',
    claim: 'Hỏi thẳng một người đang khủng hoảng về ý định tự tử sẽ gieo ý nghĩ đó vào đầu họ.',
    truth: false,
    explain:
      'Tổng quan các nghiên cứu không tìm thấy bằng chứng nào cho thấy việc hỏi làm tăng ý nghĩ tự tử. Được hỏi một cách quan tâm và không phán xét thường khiến người ta nhẹ lòng hơn, và mở đường để họ tìm sự giúp đỡ. Nếu bạn lo cho ai đó, hãy hỏi, lắng nghe, đừng để họ một mình lúc nguy cấp, và cùng họ liên hệ chuyên gia tâm lý hoặc bác sĩ. Trường hợp khẩn cấp, hãy gọi 115; nếu người đó dưới 18 tuổi, có thể gọi thêm 111.',
    source: 'Dazzi và cộng sự, 2014',
  },
];
