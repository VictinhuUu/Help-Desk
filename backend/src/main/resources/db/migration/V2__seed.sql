INSERT INTO departments (name) VALUES
 ('TI'), ('RH'), ('Financeiro'), ('Comercial'), ('Operações');

INSERT INTO categories (name, description) VALUES
 ('Hardware', 'Problemas com equipamentos físicos'),
 ('Software', 'Instalação e configuração de programas'),
 ('Internet', 'Rede, Wi-Fi e conectividade'),
 ('Impressora', 'Impressão e scanners'),
 ('Servidor', 'Servidores e infraestrutura'),
 ('Financeiro', 'Sistemas financeiros'),
 ('RH', 'Sistemas de recursos humanos'),
 ('Telefonia', 'Telefones e VoIP'),
 ('Outros', 'Demais solicitações');

-- password = Admin@123 (BCrypt)
INSERT INTO users (name, email, password, role, active, department_id, job_title)
VALUES ('Administrador', 'admin@ticketflow.com',
        '$2a$10$7EqJtq98hPqEX7fNZaFWoO.p1sXBqK8SWQmSj0jFVsK.7cGdT4/OO',
        'ADMIN', TRUE, 1, 'Administrador de Sistemas');
