-- Active: 1794483871965@@127.0.0.1@3308@smartcoffee_procedures_keynan
 Active: 1794483871965@@127.0.0.1@3308@smartcoffee_procedures_keynan
-- FUNCTION: armazena uma rotina criada dentro do MYSQL que recebe parametros, executa uma logica e devolve um valorr com return 


-- -- Exemplos de utilização:
-- -- Calculo de frete (valor do frete)
-- -- Escola (classificar medias com aprovado e reprovado)
-- -- Financeiro(Calcular juros - valor corrigido)



-- -- EX 1:

-- CREATE FUNCTION nome_funcao(parametro TIPO)

-- RETURNS tipo_de_retorno
-- DETERMINISTIC
-- Begin

-- RETURN valor;

-- end $$
-- DELIMITER ;

-- obs: RETURNS: informa qual tipo sera devolvido. RETURN  informa o resultado devolvido


-- EX 2: Total de item

DELIMITER $$

CREATE FUNCTION calcular_total_item
(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
begin 
RETURN p_preco*p_quantidade;
end &&
DELIMITER;

-- Obs: agora a função pode ser usada como se fosse uma função nativa : apresentar o resultado da Function


SELECT nome,preco,calcular_total_item(preco,3) as total_3_unidades from produto;


-- Ex2: com Decisão - Base em fidelidade

DELIMITER &&

CREATE FUNCTION classificar_fidelidade
(p_pontos int)
RETURNS VARCHAR(20)
DETERMINISTIC
begin 
IF p_pontos >= 500 THEN
RETURN 'Ouro';
ELSEIF p_pontos >= 200 THEN
RETURN 'Prata';
ELSE
RETURN 'Bronze';
end IF;
END && 
DELIMITER;
SELECT nome,pontos_fidelidade,classificar_fidelidade(pontos_fidelidade) as nivel  FROM cliente; 


-- EX 3 : Exemplo com variavel local 

DELIMITER $$

CREATE FUNCTION calcular_desconto
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN

    DECLARE v_percentual DECIMAL(5,2);

    IF p_pontos >= 500 THEN
        SET v_percentual = 0.10;

    ELSEIF p_pontos >= 200 THEN
        SET v_percentual = 0.05;

    ELSE
        SET v_percentual = 0;

    END IF;

    RETURN p_valor * v_percentual;

END $$

DELIMITER ;


-- obs: deterministic?
-- Uma função marcado como deterministic declara  que, para os mesmos valores de entrada, o resulta sera igual

--  comparações entre FUNCTION X PROCEDURE X VIEW 
-- Comparações entre FUNCTION x PROCEDURE x VIEW

-- VIEW: SELECT ... FROM view - consulta reutilizável - vw_pedidos_abertos

-- PROCEDURE: CALL ... - processo com várias etapas - registrar_pedido

-- FUNCTION: dentro da expressão / SELECT - cálculo ou classificação - calcular_desconto



-- Atividade Ampliada - Aulas 14 e 15


-- 1. Function calcular_total_item

CREATE FUNCTION calcular_total_item2 (p_preco DECIMAL(10,2),p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
begin 
RETURN p_preco*p_quantidade;
end &&
DELIMITER;

SELECT nome,calcular_total_item2(preco,5) as cinco_unidades
FROM produto;


-- 2.Function classificar_fidelidade

DELIMITER &&

CREATE FUNCTION classificar_fidelidade2
(p_pontos int)
RETURNS VARCHAR(20)
DETERMINISTIC
begin 
IF p_pontos >= 500 THEN
RETURN 'Ouro';
ELSEIF p_pontos >= 200 THEN
RETURN 'Prata';
ELSE
RETURN 'Bronze';
end IF;
END && 
DELIMITER;
SELECT nome,pontos_fidelidade,classificar_fidelidade2(pontos_fidelidade) as nivel  FROM cliente; 

-- 3 

CREATE FUNCTION calcular_desconto2
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN

    DECLARE v_percentual DECIMAL(5,2);

    IF p_pontos >= 500 THEN
        SET v_percentual = 0.10;

    ELSEIF p_pontos >= 200 THEN
        SET v_percentual = 0.05;

    ELSE
        SET v_percentual = 0;

    END IF;

    RETURN p_valor * v_percentual;

END $$

DELIMITER ;


-- 4 
DELIMITER &&;
CREATE FUNCTION situacao_estoque(
    e_quantidade INT
) RETURNS VARCHAR(20) 
DETERMINISTIC
BEGIN
IF e_quantidade >=20 THEN 
RETURN 'OK';
ELSEIF e_quantidade BETWEEN 10 and 20 THEN 
RETURN 'Atenção';
ELSE 
 RETURN 'Critico';
END IF;
END &&

SELECT id_produto,situacao_estoque(quantidade) as situacao FROM estoque

DROP FUNCTION situacao_estoque;
SELECT * FROM estoque

-- TRIGGERS

-- TRIGGER É UMA ROTINA ASSOCIADA A UMA TABELA QUE É EXECUTADA
-- AUTOMATICAMENTE QUANDO OCORRE UM INSERT, UPDATE, DELETE

-- APLICAÇÕES NO DIA-A-DIA

-- AUDITORIA: REGISTRAR PREÇO ANTIGO E NOVO SEMPRE QUE UM PRODUTO MUDA

-- SEGURANÇA: REGISTRAR EXCLUSÕES IMPORTANTES

-- Estoque: impedir quantidade negativa
-- Hospital: registrar alterações em dados criticos
-- finaceira: Criar historico de mudança de status de pagamento


CREATE TABLE AUDITORIA_PRECO (
    ID_AUDITORIA INT AUTO_INCREMENT,
    ID_PRODUTO INT NOT NULL,
    PRECO_ANTERIOR DECIMAL(10,2),
    PRECO_NOVO DECIMAL(10,2),
    ALTERADO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT PK_ID_AUDITORIA PRIMARY KEY (ID_AUDITORIA),
    CONSTRAINT FK_PRODUTO FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTO
    (ID_PRODUTO)
);

DELIMITER $$

CREATE TRIGGER TRG_PRODUTO_PRECO_UPDATE
AFTER UPDATE ON PRODUTO
FOR EACH ROW
BEGIN
    IF OLD.PRECO <> NEW.PRECO THEN
        INSERT INTO AUDITORIA_PRECO (ID_PRODUTO, PRECO_ANTERIOR, PRECO_NOVO)
        VALUES (NEW.ID_PRODUTO, OLD.PRECO, NEW.PRECO);
    END IF;
END $$

DELIMITER ;

SELECT id_produto,nome, preco FROM produto
WHERE id_produto =1;

UPDATE produto
SEt preco= 20.50
WHERE id_produto = 1;

SELECT * FROM auditoria_preco
ORDER BY ID_AUDITORIA  DESC;


-- OBS: BOA PRÁTICA - SEMPRE MOSTRE O ESTADO ANTES (BEFORE), EXECUTE A
-- MUDANÇA E DEPOIS CONSULTE O ESTADO DEPOIS (AFTER)

-- BEFORE: antes de gravar validar estoque negativo
-- AFTER: depois de gravar registrar histórico/auditoria

-- INSERT (OLD não) (NEW sim)
-- UPDATE (OLD sim) (NEW sim)
-- DELETE (OLD sim) (NEW não)


-- EX 2 - VALIDAÇÃO AUTOMÁTICA COM SIGNAL

DELIMITER $$

CREATE TRIGGER TRG_ESTOQUE_BEFORE_UPDATE
BEFORE UPDATE ON ESTOQUE
FOR EACH ROW
BEGIN
    IF NEW.QUANTIDADE < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'ESTOQUE NÃO PODE FICAR NEGATIVO';
    END IF;
END $$

DELIMITER ;


-- EX 3: BEFORE INSERT - ANTES DE INSERIR DADOS

DELIMITER $$

CREATE TRIGGER TRG_PRODUTO_BEFORE_INSERT
BEFORE INSERT ON PRODUTO
FOR EACH ROW
BEGIN
    IF NEW.PRECO <= 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'PREÇO DEVE SER MAIOR QUE ZERO';
    END IF;
END $$

DELIMITER ;

INSERT INTO produto (id_categoria,nome,preco,ativo) VALUES (1,'CAFÉ AMERICANO',-2.00, TRUE)

CREATE TABLE LOG_EXCLUSAO_PRODUTO (
    ID_LOG INT AUTO_INCREMENT,
    ID_PRODUTO INT,
    NOME_PRODUTO VARCHAR(120),
    EXCLUIDO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_LOG PRIMARY KEY (ID_LOG)
);

DELIMITER $$

CREATE TRIGGER TRG_PRODUTO_AFTER_DELETE
AFTER DELETE ON PRODUTO
FOR EACH ROW
BEGIN
    INSERT INTO LOG_EXCLUSAO_PRODUTO (
        ID_PRODUTO,
        NOME_PRODUTO
    )
    VALUES (
        OLD.ID_PRODUTO,
        OLD.NOME
    );
END $$

DELIMITER ;

INSERT INTO log_exclusao_produto(ID_PRODUTO,NOME_PRODUTO) VALUES (1,'Teste');

SELECT * FROM LOG_EXCLUSAO_PRODUTO;

-- COMO GERENCIAR

SHOW TRIGGERS;

SHOW CREATE TRIGGER NOME_TRIGGER;

DROP TRIGGER IF EXISTS NOME_TRIGGER;