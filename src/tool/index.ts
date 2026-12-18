import * as ts from "typescript/ast";
import { API } from "typescript/sync";
import * as calcium from "..";

/**
 * parses a node and generate an expression element for Calcium.
 *
 * @param n a node of TypeScript
 */
export function parseExpr(n: ts.Node): calcium.Element.Any {
  if (ts.isIdentifier(n)) {
    // a simple variable reference
    return [calcium.Keyword.Reference.Variable, n.text];
  }
  if (ts.isPropertyAccessExpression(n)) {
    // property access chains
    // the last element of property names
    const propertyName = n.name.text;
    // the object including other properties
    const obj = parseExpr(n.expression) as calcium.Element.Reference;
    return [calcium.Keyword.Reference.Property, obj, propertyName];
  }
  if (ts.isNumericLiteral(n)) {
    return [calcium.Keyword.Expression.NumberLiteral, n.text];
  }
  if (ts.isStringLiteral(n)) {
    // eg. 'Hello, World.'
    return n.text;
  }
  if (n.kind === ts.SyntaxKind.FalseKeyword) {
    // the false value
    return false;
  }
  if (n.kind === ts.SyntaxKind.TrueKeyword) {
    // the true value
    return true;
  }
  if (ts.isBinaryExpression(n)) {
    // eg. 1 + 2
    return [n.operatorToken.getText(), parseExpr(n.left), parseExpr(n.right)] as [
      calcium.Keyword.BinaryOperator,
      calcium.Element.Any,
      calcium.Element.Any,
    ];
  }
  if (ts.isTypeOfExpression(n)) {
    // eg. typeof value
    return [calcium.Keyword.UnaryOperator.TypeOf, parseExpr(n.expression)];
  }
  if (ts.isPrefixUnaryExpression(n)) {
    switch (n.operator) {
      case ts.SyntaxKind.ExclamationToken:
        // eg. !bool
        return [calcium.Keyword.UnaryOperator.Not, parseExpr(n.operand)];
      case ts.SyntaxKind.MinusToken:
        // eg. -num
        return [calcium.Keyword.UnaryOperator.Minus, parseExpr(n.operand)];
      case ts.SyntaxKind.TildeToken:
        // eg. ~num
        return [calcium.Keyword.UnaryOperator.BitwiseNot, parseExpr(n.operand)];
      case ts.SyntaxKind.PlusPlusToken:
        // eg. ++value
        return [calcium.Keyword.UnaryOperator.PreIncrement, parseExpr(n.operand)];
      case ts.SyntaxKind.MinusMinusToken:
        // eg. --value
        return [calcium.Keyword.UnaryOperator.PreDecrement, parseExpr(n.operand)];
      default:
        throw new Error("unary operator not implemented");
    }
  }
  if (ts.isPostfixUnaryExpression(n)) {
    switch (n.operator) {
      case ts.SyntaxKind.PlusPlusToken:
        // eg. value++
        return [calcium.Keyword.UnaryOperator.PostIncrement, parseExpr(n.operand)];
      case ts.SyntaxKind.MinusMinusToken:
        // eg. value--
        return [calcium.Keyword.UnaryOperator.PostDecrement, parseExpr(n.operand)];
      default:
        throw new Error("postfix unary operator not implemented");
    }
  }
  if (ts.isArrayLiteralExpression(n)) {
    // An array literal in Calcium is nested. eg. ["array", [1, 2, 3]]
    return [calcium.Keyword.Expression.ArrayLiteral, n.elements.map((e) => parseExpr(e))];
  }
  if (ts.isObjectLiteralExpression(n)) {
    // An object literal in Calcium is nested. eg. ["object", [[key1, val1], [key2, val2]]]
    const properties: calcium.Element.KeyValuePair[] = [];
    n.properties.forEach((p) => {
      if (ts.isPropertyAssignment(p)) {
        const key = (() => {
          if (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) {
            return p.name.text;
          } else {
            throw new Error("object literal key type not supported");
          }
        })();
        const value = parseExpr(p.initializer);
        properties.push([key, value]);
      } else {
        throw new Error("object literal property type not supported");
      }
    });
    return [calcium.Keyword.Expression.ObjectLiteral, properties];
  }
  if (ts.isExpressionStatement(n)) {
    // an expression statement of calling a function
    const expr = n.expression;
    if (ts.isCallExpression(expr)) {
      const ref = parseExpr(expr.expression) as calcium.Element.Reference;
      const args = expr.arguments.map((n) => parseExpr(n));
      return [calcium.Keyword.Expression.Call, ref, args];
    }
    if (ts.isPostfixUnaryExpression(expr) || ts.isPrefixUnaryExpression(expr)) {
      return parseExpr(expr);
    }
    throw new Error("expression not supported: " + expr.getText());
  }
  if (ts.isParenthesizedExpression(n)) {
    // Calcium does not have parens.
    // The order of calculation is represented by exprs like ast.
    return parseExpr(n.expression);
  }
  if (ts.isCallExpression(n)) {
    // an expression which has the invocation of a function
    const ref = parseExpr(n.expression) as calcium.Element.Reference;
    const args = n.arguments.map((a) => parseExpr(a));
    return [calcium.Keyword.Expression.Call, ref, args];
  }
  if (ts.isNewExpression(n)) {
    const klass = parseExpr(n.expression) as calcium.Element.Reference;
    if (n.arguments !== undefined) {
      const args = n.arguments.map((a) => parseExpr(a));
      return [calcium.Keyword.Expression.NewKeyword, klass, args];
    }
    return [calcium.Keyword.Expression.NewKeyword, klass, []];
  }
  if (ts.isElementAccessExpression(n)) {
    // eg. obj[prop], which is referred as a subscript in Calcium
    const obj = parseExpr(n.expression) as calcium.Element.Reference;
    const index = parseExpr(n.argumentExpression) as calcium.Element.IndexOrKey;
    return [calcium.Keyword.Reference.Subscript, obj, index];
  }
  console.error(n);
  throw new Error("not implemented: " + n.getText());
}

/**
 *
 * @param sourceCode a string value of the source code
 * written by the subset of JavaScript
 */
export function convert(sourceCode: string): string {
  // The result is an array of Calcium language's code
  const code: calcium.Statement[] = [];
  // Each statement has its indent value that represents
  // the indentation of blocks
  let indent = 1;

  const _visit = function (stmt: ts.Node) {
    if (ts.isVariableStatement(stmt)) {
      // a variable or constant declaration with an initial value

      // an identifier of the variable or constant
      const name = stmt.declarationList.declarations[0].name.getText();

      // the right hand side value
      let rhs: calcium.Element.Any = null;

      // get the rhs value
      ts.visitNode(stmt.declarationList.declarations[0].initializer, (n) => {
        rhs = parseExpr(n);
        return n; // needs to return Node type?
      });

      // push the result of this visit
      code.push([
        indent,
        [],
        calcium.Keyword.Action.Assign,
        [calcium.Keyword.Reference.Variable, name],
        rhs,
      ]);
      return;
    }
    if (ts.isExpressionStatement(stmt)) {
      // an assignment
      if (
        stmt
          .getChildren()
          .some(
            (n) =>
              n.kind === ts.SyntaxKind.BinaryExpression &&
              n.getChildAt(1).kind === ts.SyntaxKind.FirstAssignment,
          )
      ) {
        // Although assigned later, initial value is required
        let lhs: calcium.Element.Reference = [calcium.Keyword.Reference.Variable, "x"];
        let rhs: calcium.Element.Any = null;
        ts.visitNode(
          stmt.getChildren().filter((n) => n.kind === ts.SyntaxKind.BinaryExpression)[0],
          (n) => {
            const assignment = n as ts.BinaryExpression;
            lhs = parseExpr(assignment.left) as calcium.Element.Reference;
            rhs = parseExpr(assignment.right);
            return n; // need a return value
          },
        );
        code.push([indent, [], calcium.Keyword.Action.Assign, lhs, rhs]);
        return;
      } else {
        // an expression statement
        code.push([indent, [], calcium.Keyword.Action.ExprStmt, parseExpr(stmt)]);
        return;
      }
    }
    if (ts.isIfStatement(stmt)) {
      // an if statement

      // the condition expression of the if statement
      const condition = parseExpr(stmt.expression);

      // Calcium has nested extra blocks for an if statement
      code.push([indent, [], calcium.Keyword.Action.IfContainer]);

      // increment the indent
      ++indent;

      // The condition value decides whether the block should be executed
      code.push([indent, [], calcium.Keyword.Action.If, condition]);

      // increment the indent again
      ++indent;

      // visit inside the if block
      _visit(stmt.thenStatement);

      // decrement the indent when the if block ends
      --indent;

      // check this if statement is followed by else if or else
      if (stmt.elseStatement !== undefined) {
        const _visitElseIf = function (n: ts.Node) {
          if (ts.isIfStatement(n)) {
            // output an else if Action
            code.push([indent, [], calcium.Keyword.Action.ElseIf, parseExpr(n.expression)]);

            // increment the indent for the else if block
            ++indent;

            // visit inside the else if block
            _visit(n.thenStatement);

            // decrement the indent when the else if block ends
            --indent;

            // continuous else if blocks will be regarded as else if Actions
            if (n.elseStatement !== undefined) {
              _visitElseIf(n.elseStatement);
            }
          } else {
            // output an else Action
            code.push([indent, [], calcium.Keyword.Action.Else]);
            ++indent;
            _visit(n);
            --indent;
          }
        };
        _visitElseIf(stmt.elseStatement);
      }
      // decrement the indent for the ifs Action
      --indent;
      return;
    }
    if (ts.isForOfStatement(stmt)) {
      // eg. for (const s of stmts) { ... }

      // A single variable name is supported only.
      const variableName = (
        stmt.initializer as ts.VariableDeclarationList
      ).declarations[0].name.getText();

      const iterable = parseExpr(stmt.expression);

      // push the for of Action
      code.push([indent, [], calcium.Keyword.Action.ForOf, variableName, iterable]);

      // visit inside the block
      ++indent;
      _visit(stmt.statement);
      --indent;
      return;
    }
    if (ts.isWhileStatement(stmt)) {
      // eg. while (n < 10) { ... }

      const condition = parseExpr(stmt.expression);
      code.push([indent, [], calcium.Keyword.Action.While, condition]);

      // visit inside the while block
      ++indent;
      _visit(stmt.statement);
      --indent;
      return;
    }
    if (ts.isContinueStatement(stmt)) {
      code.push([indent, [], calcium.Keyword.Action.Continue]);
      return;
    }
    if (ts.isBreakStatement(stmt)) {
      code.push([indent, [], calcium.Keyword.Action.Break]);
      return;
    }
    if (ts.isFunctionDeclaration(stmt)) {
      // a function name
      const name = stmt.name!.text;
      // the parameters
      const params = stmt.parameters.map((p) => p.name.getText());

      code.push([indent, [], calcium.Keyword.Action.Function, name, params]);

      // visit inside the function
      ++indent;
      if (stmt.body !== undefined) {
        _visit(stmt.body);
      }
      --indent;
      return;
    }
    if (ts.isReturnStatement(stmt)) {
      if (stmt.expression === undefined) {
        // No return value exists.
        code.push([indent, [], calcium.Keyword.Action.Return]);
      } else {
        // There is the return value.
        code.push([indent, [], calcium.Keyword.Action.Return, parseExpr(stmt.expression)]);
      }
      return;
    }
    if (ts.isBlock(stmt)) {
      for (const s of stmt.statements) {
        _visit(s);
      }
    }
  };

  using api = new API();
  using newFile = api.createSourceFile("calcium-code.json", sourceCode);
  for (const stmt of newFile.sourceFile.statements) {
    // parse the source code and start to visit nodes
    stmt.getChildAt(0).forEachChild((s) => {
      console.log(s.kind);
      _visit(s);
    });
  }

  // conclude with an end Action
  code.push([indent, [], calcium.Keyword.Action.End]);

  // format code into readable lines
  const lines = code.map((a) => JSON.stringify(a));

  const jsonCode = `[\n${lines.reduce((c, l) => c + ",\n" + l)}\n]`;
  console.log(jsonCode);
  return jsonCode;
}
