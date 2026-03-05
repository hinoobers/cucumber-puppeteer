Feature: Korrutamis funktsioon

  Scenario: Kasutaja saab kasutada korrutamis funktsiooni kalkulaatoril
    Given Kasutaja avab kalkulaatorilehe 
    When Kasutaja sisestab kehtiva korrutamistehte
    And Vajutab = Nuppu
    Then Kasutaja peaks nägema korrutamistehte vastust
